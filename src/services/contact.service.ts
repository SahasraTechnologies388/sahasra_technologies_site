
import { emailService } from "./email.service";
import { logger } from "./logger.service";

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  service: string;
  message: string;
}

export class ContactService {
  /**
   * Processes the contact request by only focusing on email delivery first.
   */
  async processContactRequest(data: ContactFormData): Promise<boolean> {
    const { firstName, lastName, email, mobile, service, message } = data;
    const fullName = `${firstName} ${lastName}`;
    const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    logger.log(`[ContactService] --- START EMAIL PROCESS ---`);
    logger.log(`[ContactService] From: ${fullName} (${email})`);

    // Prepare data for the email templates
    const templateData = {
      fullName,
      firstName,
      email,
      mobile,
      service,
      submittedAt,
      message: message.replace(/\n/g, "<br/>"),
    };

    try {
      // 1. Send Admin Enquiry (TO: Constant Admin, FROM: Admin (with user info))
      logger.log(`[ContactService] Attempting to send Admin enquiry...`);
      const adminResponse = await emailService.sendEmail({
        from: `"${fullName}" <${process.env.GMAIL_USER || ""}>`,
        to: process.env.ADMIN_EMAIL!,
        subject: `🎓 New Enquiry from ${fullName} – Sahasra Technologies`,
        templateId: "admin-enquiry",
        templateData,
      });

      if (adminResponse.data !== "SUCCESS") {
        logger.error(`[ContactService] Admin email FAILED: ${adminResponse.data}`);
        return false;
      }

      // 2. Send User Auto-Reply (TO: User Email, FROM: Admin)
      logger.log(`[ContactService] Attempting to send User auto-reply...`);
      const userResponse = await emailService.sendEmail({
        to: email,
        subject: `✅ We received your enquiry – Sahasra Technologies`,
        templateId: "user-autoreply",
        templateData,
      });

      if (userResponse.data !== "SUCCESS") {
        logger.error(`[ContactService] User auto-reply FAILED: ${userResponse.data}`);
        return false;
      }

      logger.log(`[ContactService] --- ALL EMAILS SENT SUCCESSFULLY ---`);
      return true;
    } catch (error: unknown) {
      const err = error as Error;
      logger.error(`[ContactService] Unexpected Error in pipeline: ${err.message}`);
      return false;
    }
  }
}

export const contactService = new ContactService();
