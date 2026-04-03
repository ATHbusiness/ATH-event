import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { serviceUpdateSchema, parseBody } from "@/lib/validations";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const service = await prisma.service.findUnique({ where: { id } });
    if (!service) return errorResponse("Service not found", 404);
    return successResponse(service);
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
    const parsed = parseBody(serviceUpdateSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const service = await prisma.service.update({
      where: { id },
      data: parsed.data,
    });
    return successResponse(service);
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Service not found", 404);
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
    await prisma.service.delete({ where: { id } });
    return successResponse({ message: "Service deleted" });
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Service not found", 404);
    }
    return errorResponse("Internal server error", 500);
  }
}
