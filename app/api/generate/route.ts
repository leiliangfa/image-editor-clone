import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "X-Title": "Nano Banana - AI Image Editor",
  },
});

// Pollinations.ai - Free image generation API (no API key required)
const POLLINATIONS_API_URL = "https://image.pollinations.ai/prompt";

/**
 * Generate image using Pollinations.ai free API
 */
async function generateImageWithPollinations(prompt: string): Promise<string> {
  // Encode the prompt for URL
  const encodedPrompt = encodeURIComponent(prompt);
  const imageUrl = `${POLLINATIONS_API_URL}/${encodedPrompt}?width=1024&height=1024&nologo=true&enhance=true`;

  console.log('🟢 Pollinations image URL:', imageUrl);

  // Fetch the image to verify it works
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error('Failed to generate image with Pollinations');
  }

  // Return the direct URL (Pollinations returns the image directly)
  return imageUrl;
}

/**
 * Analyze image and generate enhanced prompt using OpenRouter
 */
async function analyzeImageAndGeneratePrompt(
  userPrompt: string,
  imageDataUrl: string
): Promise<string> {
  console.log('🔵 Analyzing image with OpenRouter...');

  const completion = await openai.chat.completions.create({
    model: "google/gemini-2.5-flash",
    messages: [
      {
        role: "system",
        content: `You are an expert at creating detailed image generation prompts. Analyze the uploaded image and the user's editing instructions, then create a comprehensive prompt that will generate the desired edited image.

Return ONLY the enhanced prompt text, nothing else. Keep it concise but descriptive (under 200 words).`
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `User wants to edit this image with the following instruction: "${userPrompt}"

Please analyze the image and create a detailed prompt for generating the edited version. Include details about:
- The overall style and mood
- Key visual elements to preserve
- The specific changes requested
- Lighting, colors, and composition

Return ONLY the final prompt text.`,
          },
          {
            type: "image_url",
            image_url: {
              url: imageDataUrl,
            },
          },
        ],
      },
    ],
    max_tokens: 500,
  });

  const enhancedPrompt = completion.choices[0]?.message?.content || userPrompt;
  console.log('🟢 Enhanced prompt:', enhancedPrompt);

  return enhancedPrompt;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, image } = body;

    if (!prompt || !image) {
      return NextResponse.json(
        { error: 'Prompt and image are required' },
        { status: 400 }
      );
    }

    console.log('🔵 Starting image generation workflow');
    console.log('🔵 User prompt:', prompt);
    console.log('🔵 Image data URL length:', image.length);

    // Step 1: Analyze image and generate enhanced prompt using OpenRouter
    let finalPrompt = prompt;
    try {
      finalPrompt = await analyzeImageAndGeneratePrompt(prompt, image);
    } catch (analysisError) {
      console.warn('⚠️ Image analysis failed, using original prompt:', analysisError);
      // Continue with original prompt if analysis fails
    }

    // Step 2: Generate image using Pollinations.ai (free API)
    console.log('🔵 Generating image with Pollinations...');
    const imageUrl = await generateImageWithPollinations(finalPrompt);

    console.log('✅ Image generation successful!');

    return NextResponse.json({
      success: true,
      result: imageUrl,
      enhancedPrompt: finalPrompt,
    });
  } catch (error) {
    console.error('🔴 Generation error:', error);
    console.error('🔴 Error details:', error instanceof Error ? error.message : 'Unknown error');

    return NextResponse.json(
      {
        error: 'Failed to generate image',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
