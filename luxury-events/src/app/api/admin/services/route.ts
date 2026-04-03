import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { serviceSchema, parseBody } from "@/lib/validations";

export async function GET(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const services = await prisma.service.findMany({ orderBy: { order: "asc" } });
    return successResponse(services);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

export async function POST(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = parseBody(serviceSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const service = await prisma.service.create({ data: parsed.data });
    return successResponse(service, 201);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
