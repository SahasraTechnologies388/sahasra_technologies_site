
import { NextRequest } from "next/server";
import { contactController } from "@/controllers/contact.controller";

/**
 * Next.js API Route for handling contact form submissions.
 * It delegates all logic to the ContactController and ContactService.
 */
export async function POST(req: NextRequest) {
  return contactController.handleContactRequest(req);
}
