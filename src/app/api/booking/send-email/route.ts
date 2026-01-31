import { NextRequest, NextResponse } from 'next/server';
import { sendBookingConfirmationEmail } from '@/lib/email';
import { BookingConfirmation } from '@/types/booking';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const { email, booking } = body as {
            email: string;
            booking: BookingConfirmation;
        };

        // Validate required fields
        if (!email) {
            return NextResponse.json(
                { success: false, error: 'Email address is required' },
                { status: 400 }
            );
        }

        if (!booking || !booking.pnr) {
            return NextResponse.json(
                { success: false, error: 'Booking details are required' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // Send the email
        const result = await sendBookingConfirmationEmail(email, booking);

        if (!result.success) {
            console.error('Failed to send email:', result.error);
            return NextResponse.json(
                { success: false, error: result.error || 'Failed to send email' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Booking confirmation email sent successfully',
            messageId: result.messageId,
        });

    } catch (error) {
        console.error('Email API error:', error);
        return NextResponse.json(
            { success: false, error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// Optionally handle GET request to show API info
export async function GET() {
    return NextResponse.json({
        name: 'Booking Email API',
        version: '1.0.0',
        endpoints: {
            POST: 'Send booking confirmation email',
        },
        requiredBody: {
            email: 'string - recipient email address',
            booking: 'BookingConfirmation object',
        },
    });
}
