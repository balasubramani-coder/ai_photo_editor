import { GoogleGenAI, Modality, Part } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash-image-preview';

export async function upscaleImageWithGemini(imageParts: Part[], scale: number = 2): Promise<string | null> {
    const upscalePrompt = `Please upscale this image by ${scale}x using advanced AI upscaling techniques. 

Requirements:
- Increase the resolution by exactly ${scale} times while maintaining aspect ratio
- Use advanced super-resolution algorithms to enhance image quality
- Preserve all fine details, textures, and sharp edges
- Enhance clarity and sharpness without introducing artifacts
- Maintain natural colors and lighting
- Use edge-preserving upscaling to prevent blurriness
- Apply noise reduction and detail enhancement
- Ensure the result looks professionally upscaled, not just enlarged
- Focus on preserving important visual elements and improving overall image quality

The output should be a high-quality, crisp, and detailed upscaled version that looks better than the original.`;

    const textPart = {
        text: upscalePrompt,
    };

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [...imageParts, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        if (response.candidates && response.candidates.length > 0) {
            const candidate = response.candidates[0];
            for (const part of candidate.content.parts) {
                if (part.inlineData) {
                    return part.inlineData.data;
                }
            }
        }
        
        return null;
    } catch (error) {
        console.error("Error calling Gemini API for upscaling:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to upscale image: ${error.message}`);
        }
        throw new Error("An unknown error occurred while upscaling the image.");
    }
}

// Alternative upscaling method with different approach
export async function upscaleImageWithGeminiEnhanced(imageParts: Part[], scale: number = 2): Promise<string | null> {
    const upscalePrompt = `Transform this image into a ${scale}x higher resolution version using professional image enhancement techniques.

Technical specifications:
- Scale factor: ${scale}x (${scale} times larger in both width and height)
- Method: Use AI-powered super-resolution with attention to detail preservation
- Quality enhancement: Apply advanced sharpening, denoising, and detail reconstruction
- Color accuracy: Maintain original color palette while enhancing vibrancy
- Edge definition: Preserve and enhance all edges and contours
- Texture preservation: Maintain and enhance fine textures and patterns
- Artifact prevention: Avoid pixelation, blurring, or artificial-looking results

The result should be a significantly improved, higher-resolution version that maintains the original's character while providing superior detail and clarity.`;

    const textPart = {
        text: upscalePrompt,
    };

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [...imageParts, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        if (response.candidates && response.candidates.length > 0) {
            const candidate = response.candidates[0];
            for (const part of candidate.content.parts) {
                if (part.inlineData) {
                    return part.inlineData.data;
                }
            }
        }
        
        return null;
    } catch (error) {
        console.error("Error calling Gemini API for enhanced upscaling:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to upscale image: ${error.message}`);
        }
        throw new Error("An unknown error occurred while upscaling the image.");
    }
}
