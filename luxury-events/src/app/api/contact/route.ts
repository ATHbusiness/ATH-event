import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/auth";
import { leadSchema, parseBody } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = parseBody(leadSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const lead = await prisma.lead.create({ data: parsed.data });

    return successResponse(
      { message: "Thank you for your inquiry. We'll be in touch shortly!", id: lead.id },
      201
    );
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
