import { NextRequest } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { signToken, errorResponse, successResponse } from "@/lib/auth";
import { loginSchema, parseBody } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = parseBody(loginSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const { email, password } = parsed.data;

    const admin = await prisma.adminUser.findUnique({ where: { email } });
    if (!admin) {
      return errorResponse("Invalid credentials", 401);
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return errorResponse("Invalid credentials", 401);
    }

    const token = signToken({ userId: admin.id, email: admin.email });

    return successResponse({
      token,
      user: { id: admin.id, email: admin.email, name: admin.name },
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
