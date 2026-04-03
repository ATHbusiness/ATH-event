import { NextRequest } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    // Only allow seeding if no admin users exist
    const count = await prisma.adminUser.count();
    if (count > 0) {
      return errorResponse("Admin user already exists. Use login instead.", 403);
    }

    const body = await req.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return errorResponse("Email, password, and name are required");
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const admin = await prisma.adminUser.create({
      data: { email, password: hashedPassword, name },
    });

    return successResponse(
      { message: "Admin user created", id: admin.id, email: admin.email },
      201
    );
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

export async function GET(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  return successResponse({ userId: auth.userId, email: auth.email });
}
