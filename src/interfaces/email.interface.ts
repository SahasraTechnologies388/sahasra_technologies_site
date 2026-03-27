
export interface EmailRequest {
  from?: string;
  to: string;
  subject: string;
  templateId?: string;
  templateData?: Record<string, string>;
}

export type EmailResponseData = 'SUCCESS' | 'AUTH_ERROR' | 'NETWORK_ERROR' | 'SERVER_ERROR';

export interface EmailResponse {
  data: EmailResponseData;
}
