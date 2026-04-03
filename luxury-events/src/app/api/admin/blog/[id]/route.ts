import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticateRequest, errorResponse, successResponse } from "@/lib/auth";
import { blogUpdateSchema, parseBody } from "@/lib/validations";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticateRequest(req);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const post = await prisma.blog.findUnique({ where: { id } });
    if (!post) return errorResponse("Blog post not found", 404);
    return successResponse(post);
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
    const parsed = parseBody(blogUpdateSchema, body);
    if (!parsed.success) return errorResponse(parsed.error);

    if (parsed.data.slug) {
      const existing = await prisma.blog.findUnique({ where: { slug: parsed.data.slug } });
      if (existing && existing.id !== id) {
        return errorResponse("A post with this slug already exists", 409);
      }
    }

    const post = await prisma.blog.update({ where: { id }, data: parsed.data });
    return successResponse(post);
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Blog post not found", 404);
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
    await prisma.blog.delete({ where: { id } });
    return successResponse({ message: "Blog post deleted" });
  } catch (e: unknown) {
    if (e && typeof e === "object" && "code" in e && e.code === "P2025") {
      return errorResponse("Blog post not found", 404);
    }
    return errorResponse("Internal server error", 500);
  }
}
