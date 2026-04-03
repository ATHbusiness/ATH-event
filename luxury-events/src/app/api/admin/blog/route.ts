import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { blogSchema, parseBody } from "@/lib/validations";

export async function GET(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const posts = await prisma.blog.findMany({ orderBy: { createdAt: "desc" } });
    return successResponse(posts);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

export async function POST(req: NextRequest) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = parseBody(blogSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    const existing = await prisma.blog.findUnique({ where: { slug: parsed.data.slug } });
    if (existing) return errorResponse("A post with this slug already exists", 409);

    const post = await prisma.blog.create({ data: parsed.data });
    return successResponse(post, 201);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
