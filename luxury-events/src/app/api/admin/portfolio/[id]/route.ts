import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { portfolioUpdateSchema, parseBody } from "@/lib/validations";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const item = await prisma.portfolio.findUnique({ where: { id } });
    if (!item) return errorResponse("Portfolio item not found", 404);
    return successResponse(item);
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
    const parsed = parseBody(portfolioUpdateSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const data: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.date) data.date = new Date(parsed.data.date);

    const item = await prisma.portfolio.update({ where: { id }, data });
    return successResponse(item);
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Portfolio item not found", 404);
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
    await prisma.portfolio.delete({ where: { id } });
    return successResponse({ message: "Portfolio item deleted" });
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Portfolio item not found", 404);
    }
    return errorResponse("Internal server error", 500);
  }
}
