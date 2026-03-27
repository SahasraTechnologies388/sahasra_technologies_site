
import { NextRequest, NextResponse } from "next/server";
import { contactService, ContactFormData } from "../services/contact.service";
import { logger } from "../services/logger.service";

export class ContactController {
  /**
   * Main entry point to handle POST requests from the contact form.
   */
  async handleContactRequest(req: NextRequest) {
    try {
      const body: ContactFormData = await req.json();
      const { firstName, email, mobile, service } = body;

      // Basic validation (Matching frontend rules)
      if (!firstName || !email || !mobile || !service) {
        logger.error("[ContactController] Validation failed: Missing required fields (First Name, Email, Mobile, or Service)");
        return NextResponse.json({ error: "First Name, Email, Mobile, and Service are mandatory." }, { status: 400 });
      }

      logger.log(`[ContactController] Handling enquiry from: ${email}`);

      // Forward to the service to process (and eventually the Email Service)
      const isProcessed = await contactService.processContactRequest(body);

      if (isProcessed) {
        logger.log("[ContactController] Enquiry processed successfully.");
        return NextResponse.json({ success: true }, { status: 200 });
      } else {
        logger.error("[ContactController] Service failed to process enquiry.");
        return NextResponse.json({ error: "Service Error: Failed to send emails." }, { status: 500 });
      }
    } catch (error) {
      logger.error(`[ContactController] Unhandled Error: ${error}`);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
  }
}

export const contactController = new ContactController();
