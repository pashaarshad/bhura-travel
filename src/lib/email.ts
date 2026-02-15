import { Resend } from 'resend';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// Email sender configuration
// Note: Without a verified domain, use 'onboarding@resend.dev'
// With verified domain, use 'bookings@yourdomain.com'
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'bhuraro.com <onboarding@resend.dev>';

// Generic email send function for general use (contact forms, notifications, etc.)
export async function sendEmail(
    toEmail: string,
    subject: string,
    htmlContent: string,
    textContent?: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: toEmail,
            subject,
            html: htmlContent,
            ...(textContent ? { text: textContent } : {}),
        });

        if (error) {
            console.error('Resend error:', error);
            return { success: false, error: error.message };
        }

        console.log('Email sent successfully:', data?.id);
        return { success: true, messageId: data?.id };
    } catch (err) {
        console.error('Email send error:', err);
        return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
    }
}
