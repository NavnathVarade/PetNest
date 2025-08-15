import { GoogleGenerativeAI } from "@google/generative-ai";
import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import fs from "fs";
import ApiResponse from "../utils/ApiResponse";

// Ensure the GEMINI_API_KEY is properly set
const geminiApiKey = process.env.GEMINI_API_KEY;
if (!geminiApiKey) {
  throw new Error("GEMINI_API_KEY is not set. Please set it in your environment variables.");
}

console.log("Using GEMINI_API_KEY:", geminiApiKey);
const genAI = new GoogleGenerativeAI(String(geminiApiKey));

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Refined prompt for strict JSON response
const prompt = `You are a pet detection model and you detect the features of the pet
    from the given image.
    Detect the image of the pet and tell it's feature in the given json format
    The breed feature has two enum one for cat and one for dogs choose accordingly you select the type
    Don't give any answer out of enum, if the none of the answers match enum return null simply for that key
    {
        type : enum(["dog","cat"]),
        breed : enum(["labrador","bulldog","german-shepherd","rottweiler","golden-retriever","others"]) | enum(["ragdoll","maine-coon","shorthair","persian","siberian","others"]),
        color : enum(["brown","white","gray","black","others"]),
    }
    Give the answer in the stringified format of the json, don't add any other things
    Try to find the answer of everything precisely and always as much as possible
    In worst case if you dont know the answer of any field return that field as null`;

// Helper function to convert file to generative part
function fileToGenerativePart(path: string, mimeType: string) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(path)).toString("base64"),
      mimeType,
    },
  };
}

// Main handler function for pet detection
const detectImage = asyncHandler(async (req: Request, res: Response) => {
  try {
    // Check if file is provided
    if (!req.file) {
      return res.status(400).json(new ApiResponse(400, "No image file uploaded."));
    }

    const imagePath = req.file.path;
    const imageParts = [
      fileToGenerativePart(imagePath, "image/png"),
      fileToGenerativePart(imagePath, "image/jpeg"),
      fileToGenerativePart(imagePath, "image/webp"),
    ];

    // Delete the uploaded file to save disk space
    fs.unlink(imagePath, (err) => {
      if (err) console.warn("Failed to delete uploaded file:", err);
    });

    // Generate content using the model
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = result.response;
    const rawText = response.text();
    console.log("Raw response text:", rawText);

    // Clean up the raw response to remove the "```json" and "```" part
    const cleanedText = rawText.replace(/^```json\s*|\s*```$/g, "").trim();

    // Attempt to parse the cleaned response as JSON
    let text;
    try {
      text = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error("Failed to parse response as JSON:", parseError);
      return res.status(500).json(new ApiResponse(500, "Invalid response from AI model."));
    }

    // Validate response fields
    if (
      ![
        "labrador",
        "bulldog",
        "german-shepherd",
        "rottweiler",
        "golden-retriever",
        "others",
        "ragdoll",
        "maine-coon",
        "shorthair",
        "persian",
        "siberian",
      ].includes(text.breed)
    ) {
      text.breed = "others";
    }
    if (!["cat", "dog"].includes(text.type)) {
      text.type = null;
      text.breed = null;
    }
    if (!["brown", "white", "gray", "black", "others"].includes(text.color)) {
      text.color = "others";
    }

    // Send validated response
    res.status(200).json(new ApiResponse(200, { text }));
  } catch (error) {
    console.error("Error in detectImage:", error);
    res.status(500).json(new ApiResponse(500, "Internal server error."));
  }
});

export { detectImage };

