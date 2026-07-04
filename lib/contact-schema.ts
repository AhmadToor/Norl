import { z } from "zod";

const namePattern = /^[\p{L}\p{M}0-9 .,'’"\-]+$/u;
const headerPattern = /^[^\r\n<>\x00-\x1F]+$/;
const messagePattern = /^[^\x00-\x08\x0B\x0C\x0E-\x1F<>]+$/;

export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(80, "Name must be 80 characters or less")
      .regex(namePattern, "Name contains invalid characters"),
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(320, "Email is too long"),
    subject: z
      .string()
      .trim()
      .min(5, "Subject must be at least 5 characters")
      .max(120, "Subject must be 120 characters or less")
      .regex(headerPattern, "Subject contains invalid characters"),
    message: z
      .string()
      .trim()
      .min(15, "Message must be at least 15 characters")
      .max(1200, "Message is too long")
      .regex(messagePattern, "Message contains invalid characters"),
    website: z.string().trim().max(0).optional(),
    turnstileToken: z
      .string()
      .trim()
      .min(10, "Cloudflare validation is required")
      .max(8192, "Cloudflare token is too long"),
  })
  .refine((data) => data.website === "", {
    message: "Bot submission detected",
    path: ["website"],
  });

export type ContactFormData = z.infer<typeof contactSchema>;
