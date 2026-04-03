import { z } from "zod";

// Admin
export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Service
export const serviceSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  category: z.string().min(1, "Category is required").max(100),
  description: z.string().min(1, "Description is required").max(5000),
  price: z.string().min(1, "Price is required").max(100),
  imageUrl: z.string().url().nullable().optional(),
  features: z.array(z.string()).optional(),
  status: z.enum(["active", "draft"]).optional(),
  order: z.number().int().optional(),
});

export const serviceUpdateSchema = serviceSchema.partial();

// Portfolio
export const portfolioSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  category: z.string().min(1, "Category is required").max(100),
  client: z.string().min(1, "Client is required").max(200),
  description: z.string().min(1, "Description is required").max(5000),
  imageUrl: z.string().url().nullable().optional(),
  images: z.array(z.string().url()).optional(),
  date: z.string().min(1, "Date is required"),
  guests: z.number().int().min(0).optional(),
  status: z.enum(["published", "draft"]).optional(),
});

export const portfolioUpdateSchema = portfolioSchema.partial();

// Blog
export const blogSchema = z.object({
  title: z.string().min(1, "Title is required").max(300),
  slug: z.string().min(1, "Slug is required").max(300).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  category: z.string().min(1, "Category is required").max(100),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().min(1, "Excerpt is required").max(500),
  imageUrl: z.string().url().nullable().optional(),
  author: z.string().max(200).optional(),
  status: z.enum(["published", "draft"]).optional(),
});

export const blogUpdateSchema = blogSchema.partial();

// Lead (contact form)
export const leadSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Invalid email"),
  phone: z.string().max(20).nullable().optional(),
  eventType: z.string().min(1, "Event type is required").max(100),
  eventDate: z.string().nullable().optional(),
  guests: z.number().int().min(1).nullable().optional(),
  message: z.string().max(5000).nullable().optional(),
});

export const leadUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

export function parseBody<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; error: string } {
  const result = schema.safeParse(data);
  if (!result.success) {
    const messages = result.error.issues.map((i) => i.message).join(", ");
    return { success: false, error: messages };
  }
  return { success: true, data: result.data };
}
