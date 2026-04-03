import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { leadUpdateSchema, parseBody } from "@/lib/validations";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) return errorResponse("Lead not found", 404);
    return successResponse(lead);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = parseBody(leadUpdateSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const lead = await prisma.lead.update({
      where: { id },
      data: parsed.data,
    });
    return successResponse(lead);
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Lead not found", 404);
    }
    return errorResponse("Internal server error", 500);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    await prisma.lead.delete({ where: { id } });
    return successResponse({ message: "Lead deleted" });
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Lead not found", 404);
    }
    return errorResponse("Internal server error", 500);
  }
}
