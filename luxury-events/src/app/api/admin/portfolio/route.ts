import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { portfolioSchema, parseBody } from "@/lib/validations";

export async function GET(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const portfolio = await prisma.portfolio.findMany({ orderBy: { date: "desc" } });
    return successResponse(portfolio);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

export async function POST(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = parseBody(portfolioSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const item = await prisma.portfolio.create({
      data: {
        ...parsed.data,
        date: new Date(parsed.data.date),
      },
    });
    return successResponse(item, 201);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
