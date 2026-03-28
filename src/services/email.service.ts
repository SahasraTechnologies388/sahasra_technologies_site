
import { createTransport, type Transporter } from 'nodemailer';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { EmailRequest, EmailResponse } from '../interfaces/email.interface';
import { logger, LoggerService } from './logger.service';

export class EmailService {
  private transporter!: Transporter;
  private readonly templatesPath = join(process.cwd(), 'templates');
  private readonly templateCache = new Map<string, string>();

  constructor(private readonly _logger: LoggerService) {
    this.initializeTransporter();
  }

  private initializeTransporter(): void {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!user || !pass) {
      this._logger.error('Missing Gmail credentials in .env');
      return;
    }

    this._logger.log(`Initializing email transporter for user: ${user} (SSL Mode/Port 465)`);

    this.transporter = createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true, // SSL
      auth: {
        user,
        pass,
      },
      tls: {
          rejectUnauthorized: false // Bypass self-signed certificate errors
      }
    });

    // Explicitly verify the connection on initialization
    this.transporter.verify((error) => {
        if (error) {
            this._logger.error(`[EmailService] Transporter VERIFICATION FAILED: ${error.message}`);
        } else {
            this._logger.log('[EmailService] Transporter is ready to deliver messages');
        }
    });
  }

  async sendEmail(request: EmailRequest): Promise<EmailResponse> {
    this._logger.log(`[EmailService] Starting email send to: ${request.to}`);

    try {
      let emailBody = '';

      if (request.templateId && request.templateData) {
        this._logger.log(`[EmailService] Loading template: ${request.templateId}`);
        emailBody = await this.loadAndRenderTemplate(request.templateId, request.templateData);
      }

      const mailOptions = {
        from: request.from || `"Sahasra Technologies" <${process.env.GMAIL_USER || ""}>`,
        replyTo: request.templateData?.email || request.from,
        to: request.to,
        subject: request.subject,
        html: emailBody,
      };

      this._logger.log(`[EmailService] SMTP Payload: From=${mailOptions.from}, To=${mailOptions.to}, ReplyTo=${mailOptions.replyTo}`);
      this._logger.log('[EmailService] Sending email via SMTP...');
      if (!this.transporter) {
          throw new Error('Transporter not initialized');
      }
      await this.transporter.sendMail(mailOptions);
      this._logger.log('[EmailService] Email sent successfully');

      return {
        data: 'SUCCESS',
      } as EmailResponse;
    } catch (error: unknown) {
      const err = error as { message?: string; code?: string; stack?: string };
      const errorMessage = err.message || 'Unknown error';
      this._logger.error(`[EmailService] SMTP ERROR: ${errorMessage}`, err.stack);

      if (err.code === 'EAUTH') {
        return { data: 'AUTH_ERROR' } as EmailResponse;
      }

      if (err.code === 'ESOCKET') {
        return { data: 'NETWORK_ERROR' } as EmailResponse;
      }

      return { data: 'SERVER_ERROR' } as EmailResponse;
    }
  }

  private async loadAndRenderTemplate(templateId: string, data: Record<string, string>): Promise<string> {
    try {
      let template = this.templateCache.get(templateId);

      if (!template) {
        const templatePath = join(this.templatesPath, `${templateId}.html`);
        template = await readFile(templatePath, 'utf-8');
        this.templateCache.set(templateId, template);
        this._logger.log(`Template cached: ${templateId}`);
      }

      let rendered = template;
      for (const [key, value] of Object.entries(data)) {
        const placeholder = `{{${key}}}`;
        rendered = rendered.split(placeholder).join(value);
      }

      return rendered;
    } catch (error: unknown) {
      const err = error as Error;
      this._logger.error(`Failed to load and render template: ${err.message}`, err.stack);
      return '';
    }
  }
}

// Singleton for easy access in API routes
export const emailService = new EmailService(logger);
