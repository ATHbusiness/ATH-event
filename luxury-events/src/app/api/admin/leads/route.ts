import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { leadUpdateSchema, parseBody } from "@/lib/validations";

export async function GET(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const where = status && status !== "all" ? { status } : {};
    const leads = await prisma.lead.findMany({ where, orderBy: { createdAt: "desc" } });
    return successResponse(leads);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
