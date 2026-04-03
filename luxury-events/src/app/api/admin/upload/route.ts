import { NextRequest } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "elite-events";

    if (!file) {
      return errorResponse("No file provided");
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return errorResponse("Invalid file type. Allowed: JPEG, PNG, WebP, GIF");
    }

    if (file.size > MAX_FILE_SIZE) {
      return errorResponse("File too large. Maximum size: 10MB");
    }

    // Sanitize folder name
    const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 50);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await new Promise<{
      secure_url: string;
      public_id: string;
      width: number;
      height: number;
      format: string;
      bytes: number;
    }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `elite-events/${safeFolder}`,
            resource_type: "image",
            transformation: [
              { quality: "auto", fetch_format: "auto" },
            ],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result!);
          }
        )
        .end(buffer);
    });

    return successResponse({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      size: result.bytes,
    }, 201);
  } catch {
    return errorResponse("Upload failed", 500);
  }
}

export async function DELETE(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { publicId } = await req.json();

    if (!publicId || typeof publicId !== "string") {
      return errorResponse("publicId is required");
    }

    // Validate publicId format to prevent path traversal
    if (!/^[a-zA-Z0-9_\-/]+$/.test(publicId)) {
      return errorResponse("Invalid publicId format");
    }

    await cloudinary.uploader.destroy(publicId);
    return successResponse({ message: "Image deleted" });
  } catch {
    return errorResponse("Delete failed", 500);
  }
}
