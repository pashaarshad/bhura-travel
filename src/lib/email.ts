import { Resend } from 'resend';
import { BookingConfirmation } from '@/types/booking';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// Email sender configuration
// Note: Without a verified domain, use 'onboarding@resend.dev'
// With verified domain, use 'bookings@yourdomain.com'
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Bhura Travel <onboarding@resend.dev>';

// Format date for email
function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

// Format time
function formatTime(time: string): string {
    return time;
}

// Generate booking confirmation email HTML
function generateBookingEmailHTML(booking: BookingConfirmation): string {
    const flight = booking.flight;
    const passengers = booking.passengers;
    const pricing = booking.pricing;

    const passengersList = passengers.map((p, i) => `
        <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${i + 1}</td>
            <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${p.title} ${p.firstName} ${p.lastName}</td>
            <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}</td>
            <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${p.seatNumber || 'Not Selected'}</td>
        </tr>
    `).join('');

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Confirmation - ${booking.pnr}</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background-color: #f7f8fa;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f7f8fa; padding: 40px 20px;">
            <tr>
                <td align="center">
                    <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                        
                        <!-- Header -->
                        <tr>
                            <td style="background: linear-gradient(135deg, #0770e3 0%, #05203c 100%); padding: 32px; text-align: center;">
                                <h1 style="margin: 0; color: #ffffff; font-size: 28px;">✈️ Bhura Travel</h1>
                                <p style="margin: 8px 0 0; color: rgba(255,255,255,0.8); font-size: 14px;">Your Booking is Confirmed!</p>
                            </td>
                        </tr>
                        
                        <!-- Success Icon -->
                        <tr>
                            <td style="padding: 32px 32px 16px; text-align: center;">
                                <div style="width: 80px; height: 80px; background: #dcfce7; border-radius: 50%; margin: 0 auto; display: flex; align-items: center; justify-content: center;">
                                    <span style="font-size: 40px;">✓</span>
                                </div>
                                <h2 style="margin: 16px 0 8px; color: #00a698; font-size: 24px;">Payment Successful!</h2>
                                <p style="margin: 0; color: #64748b; font-size: 14px;">Thank you for booking with Bhura Travel</p>
                            </td>
                        </tr>
                        
                        <!-- PNR Box -->
                        <tr>
                            <td style="padding: 0 32px 24px;">
                                <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #0770e3 0%, #05203c 100%); border-radius: 12px; text-align: center;">
                                    <tr>
                                        <td style="padding: 24px;">
                                            <p style="margin: 0 0 8px; color: rgba(255,255,255,0.8); font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Booking Reference (PNR)</p>
                                            <h2 style="margin: 0; color: #ffffff; font-size: 36px; letter-spacing: 6px; font-weight: 800;">${booking.pnr}</h2>
                                            <p style="margin: 12px 0 0; color: rgba(255,255,255,0.7); font-size: 11px;">Save this reference for check-in and support</p>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Flight Details -->
                        <tr>
                            <td style="padding: 0 32px 24px;">
                                <h3 style="margin: 0 0 16px; color: #05203c; font-size: 18px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px;">✈️ Flight Details</h3>
                                <table width="100%" cellpadding="0" cellspacing="0" style="background: #f8fafc; border-radius: 12px;">
                                    <tr>
                                        <td style="padding: 20px;">
                                            <table width="100%" cellpadding="0" cellspacing="0">
                                                <tr>
                                                    <td style="text-align: left; width: 30%;">
                                                        <p style="margin: 0; font-size: 24px; font-weight: 700; color: #05203c;">${formatTime(flight.departureTime)}</p>
                                                        <p style="margin: 4px 0 0; font-size: 14px; font-weight: 600; color: #0770e3;">${flight.origin.code}</p>
                                                        <p style="margin: 4px 0 0; font-size: 12px; color: #64748b;">${flight.origin.city}</p>
                                                    </td>
                                                    <td style="text-align: center; width: 40%;">
                                                        <p style="margin: 0; font-size: 12px; color: #64748b;">${flight.duration}</p>
                                                        <div style="height: 2px; background: linear-gradient(90deg, #e2e8f0, #0770e3, #e2e8f0); margin: 8px 0;"></div>
                                                        <p style="margin: 0; font-size: 11px; color: #00a698; font-weight: 500;">${flight.stops === 0 ? 'Non-Stop' : flight.stops + ' Stop'}</p>
                                                    </td>
                                                    <td style="text-align: right; width: 30%;">
                                                        <p style="margin: 0; font-size: 24px; font-weight: 700; color: #05203c;">${formatTime(flight.arrivalTime)}</p>
                                                        <p style="margin: 4px 0 0; font-size: 14px; font-weight: 600; color: #0770e3;">${flight.destination.code}</p>
                                                        <p style="margin: 4px 0 0; font-size: 12px; color: #64748b;">${flight.destination.city}</p>
                                                    </td>
                                                </tr>
                                            </table>
                                            <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 16px; border-top: 1px dashed #e2e8f0; padding-top: 16px;">
                                                <tr>
                                                    <td style="font-size: 12px; color: #64748b;">
                                                        <strong style="color: #05203c;">${flight.airline}</strong> • ${flight.flightNumber} • ${flight.aircraft}
                                                    </td>
                                                    <td style="text-align: right; font-size: 12px; color: #0770e3; font-weight: 500; text-transform: capitalize;">
                                                        ${flight.cabinClass.replace('_', ' ')}
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Passenger Details -->
                        <tr>
                            <td style="padding: 0 32px 24px;">
                                <h3 style="margin: 0 0 16px; color: #05203c; font-size: 18px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px;">👥 Passenger Details</h3>
                                <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                                    <tr style="background: #f8fafc;">
                                        <th style="padding: 12px; text-align: left; font-size: 12px; color: #64748b; font-weight: 600;">#</th>
                                        <th style="padding: 12px; text-align: left; font-size: 12px; color: #64748b; font-weight: 600;">Name</th>
                                        <th style="padding: 12px; text-align: left; font-size: 12px; color: #64748b; font-weight: 600;">Type</th>
                                        <th style="padding: 12px; text-align: left; font-size: 12px; color: #64748b; font-weight: 600;">Seat</th>
                                    </tr>
                                    ${passengersList}
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Payment Summary -->
                        <tr>
                            <td style="padding: 0 32px 24px;">
                                <h3 style="margin: 0 0 16px; color: #05203c; font-size: 18px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px;">💳 Payment Summary</h3>
                                <table width="100%" cellpadding="0" cellspacing="0">
                                    <tr>
                                        <td style="padding: 8px 0; font-size: 14px; color: #64748b;">Base Fare</td>
                                        <td style="padding: 8px 0; font-size: 14px; color: #05203c; text-align: right;">₹${pricing.baseFare.toLocaleString('en-IN')}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; font-size: 14px; color: #64748b;">Taxes & Fees</td>
                                        <td style="padding: 8px 0; font-size: 14px; color: #05203c; text-align: right;">₹${pricing.taxes.toLocaleString('en-IN')}</td>
                                    </tr>
                                    ${pricing.seatsCost > 0 ? `
                                    <tr>
                                        <td style="padding: 8px 0; font-size: 14px; color: #64748b;">Seat Selection</td>
                                        <td style="padding: 8px 0; font-size: 14px; color: #05203c; text-align: right;">₹${pricing.seatsCost.toLocaleString('en-IN')}</td>
                                    </tr>
                                    ` : ''}
                                    ${pricing.addOnsCost > 0 ? `
                                    <tr>
                                        <td style="padding: 8px 0; font-size: 14px; color: #64748b;">Add-ons</td>
                                        <td style="padding: 8px 0; font-size: 14px; color: #05203c; text-align: right;">₹${pricing.addOnsCost.toLocaleString('en-IN')}</td>
                                    </tr>
                                    ` : ''}
                                    ${pricing.discount > 0 ? `
                                    <tr>
                                        <td style="padding: 8px 0; font-size: 14px; color: #00a698;">Discount</td>
                                        <td style="padding: 8px 0; font-size: 14px; color: #00a698; text-align: right;">-₹${pricing.discount.toLocaleString('en-IN')}</td>
                                    </tr>
                                    ` : ''}
                                    <tr style="border-top: 2px solid #e2e8f0;">
                                        <td style="padding: 16px 0 8px; font-size: 18px; font-weight: 700; color: #05203c;">Total Paid</td>
                                        <td style="padding: 16px 0 8px; font-size: 18px; font-weight: 700; color: #05203c; text-align: right;">₹${pricing.totalFare.toLocaleString('en-IN')}</td>
                                    </tr>
                                </table>
                                <div style="background: #dcfce7; border-radius: 8px; padding: 12px; text-align: center; margin-top: 16px;">
                                    <span style="color: #15803d; font-size: 14px; font-weight: 600;">✓ Payment Successful</span>
                                </div>
                            </td>
                        </tr>
                        
                        <!-- Important Information -->
                        <tr>
                            <td style="padding: 0 32px 24px;">
                                <table width="100%" cellpadding="0" cellspacing="0" style="background: #e8f4fd; border-radius: 12px; border-left: 4px solid #0770e3;">
                                    <tr>
                                        <td style="padding: 20px;">
                                            <h4 style="margin: 0 0 12px; color: #05203c; font-size: 16px;">📋 Important Information</h4>
                                            <ul style="margin: 0; padding-left: 20px; color: #64748b; font-size: 13px; line-height: 1.8;">
                                                <li>Web check-in opens <strong>48 hours</strong> before departure</li>
                                                <li>Arrive at the airport at least <strong>2 hours</strong> before domestic flights</li>
                                                <li>Carry a valid <strong>government-issued photo ID</strong></li>
                                                <li>Keep your PNR <strong>${booking.pnr}</strong> handy for check-in</li>
                                            </ul>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        
                        <!-- CTA Buttons -->
                        <tr>
                            <td style="padding: 0 32px 32px; text-align: center;">
                                <a href="https://bhura-travel.com/my-bookings" style="display: inline-block; background: #0770e3; color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; margin-right: 12px;">View Booking</a>
                                <a href="https://bhura-travel.com/check-in" style="display: inline-block; background: #ffffff; color: #0770e3; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; border: 2px solid #0770e3;">Web Check-in</a>
                            </td>
                        </tr>
                        
                        <!-- Footer -->
                        <tr>
                            <td style="background: #f8fafc; padding: 24px 32px; text-align: center; border-top: 1px solid #e2e8f0;">
                                <p style="margin: 0 0 8px; font-size: 14px; color: #64748b;">Need Help? Contact our support team</p>
                                <p style="margin: 0 0 16px; font-size: 14px; color: #0770e3;">
                                    <a href="mailto:support@bhura-travel.com" style="color: #0770e3; text-decoration: none;">support@bhura-travel.com</a> | 
                                    <a href="tel:+911234567890" style="color: #0770e3; text-decoration: none;">+91 123 456 7890</a>
                                </p>
                                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                                    © ${new Date().getFullYear()} Bhura Travel. All rights reserved.<br>
                                    This is a demo booking confirmation email.
                                </p>
                            </td>
                        </tr>
                        
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
}

// Generate plain text version
function generateBookingEmailText(booking: BookingConfirmation): string {
    const flight = booking.flight;
    const passengers = booking.passengers;
    const pricing = booking.pricing;

    return `
BOOKING CONFIRMED - BHURA TRAVEL
================================

Your booking reference (PNR): ${booking.pnr}

FLIGHT DETAILS
--------------
${flight.airline} ${flight.flightNumber}
${flight.origin.city} (${flight.origin.code}) → ${flight.destination.city} (${flight.destination.code})
Departure: ${flight.departureTime}
Arrival: ${flight.arrivalTime}
Duration: ${flight.duration}
Class: ${flight.cabinClass.replace('_', ' ')}

PASSENGERS
----------
${passengers.map((p, i) => `${i + 1}. ${p.title} ${p.firstName} ${p.lastName} (${p.type}) - Seat: ${p.seatNumber || 'Not selected'}`).join('\n')}

PAYMENT SUMMARY
---------------
Base Fare: ₹${pricing.baseFare.toLocaleString('en-IN')}
Taxes & Fees: ₹${pricing.taxes.toLocaleString('en-IN')}
${pricing.seatsCost > 0 ? `Seat Selection: ₹${pricing.seatsCost.toLocaleString('en-IN')}\n` : ''}${pricing.addOnsCost > 0 ? `Add-ons: ₹${pricing.addOnsCost.toLocaleString('en-IN')}\n` : ''}${pricing.discount > 0 ? `Discount: -₹${pricing.discount.toLocaleString('en-IN')}\n` : ''}
TOTAL PAID: ₹${pricing.totalFare.toLocaleString('en-IN')}

IMPORTANT INFORMATION
---------------------
• Web check-in opens 48 hours before departure
• Arrive at the airport at least 2 hours before domestic flights
• Carry a valid government-issued photo ID
• Keep your PNR (${booking.pnr}) handy for check-in

Need help? Contact us at support@bhura-travel.com

© ${new Date().getFullYear()} Bhura Travel. All rights reserved.
This is a demo booking confirmation email.
    `.trim();
}

// Send booking confirmation email
export async function sendBookingConfirmationEmail(
    toEmail: string,
    booking: BookingConfirmation
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: toEmail,
            subject: `✈️ Booking Confirmed! Your PNR: ${booking.pnr} | Bhura Travel`,
            html: generateBookingEmailHTML(booking),
            text: generateBookingEmailText(booking),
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

// Send booking cancellation email (for future use)
export async function sendBookingCancellationEmail(
    toEmail: string,
    pnr: string,
    refundAmount: number
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: toEmail,
            subject: `Booking Cancelled - PNR: ${pnr} | Bhura Travel`,
            html: `
                <h1>Booking Cancelled</h1>
                <p>Your booking with PNR <strong>${pnr}</strong> has been cancelled.</p>
                <p>Refund amount: ₹${refundAmount.toLocaleString('en-IN')}</p>
                <p>The refund will be processed within 5-7 business days.</p>
            `,
        });

        if (error) {
            return { success: false, error: error.message };
        }

        return { success: true, messageId: data?.id };
    } catch (err) {
        return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
    }
}
