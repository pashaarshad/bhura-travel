import { NextRequest, NextResponse } from 'next/server';
import { addDays, format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

// Generate mock calendar prices for a month
function generateCalendarPrices(
    origin: string,
    destination: string,
    month: string // Format: yyyy-MM
) {
    const monthDate = new Date(`${month}-01`);
    const start = startOfMonth(monthDate);
    const end = endOfMonth(monthDate);
    const days = eachDayOfInterval({ start, end });
    const today = new Date();

    const prices: Record<string, { price: number; level: 'low' | 'medium' | 'high'; available: boolean }> = {};

    days.forEach((day) => {
        const dateKey = format(day, 'yyyy-MM-dd');
        const isPast = day < today;

        if (!isPast) {
            // Base price with some variation
            const basePrice = 4500 + Math.random() * 8000;
            const isWeekend = day.getDay() === 0 || day.getDay() === 6;
            const weekendMultiplier = isWeekend ? 1.3 : 1;
            const price = Math.round(basePrice * weekendMultiplier);

            // Determine price level
            let level: 'low' | 'medium' | 'high';
            if (price < 6500) level = 'low';
            else if (price < 9500) level = 'medium';
            else level = 'high';

            prices[dateKey] = {
                price,
                level,
                available: Math.random() > 0.1, // 90% availability
            };
        }
    });

    return prices;
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);

    const origin = searchParams.get('origin') || 'DEL';
    const destination = searchParams.get('destination') || 'BOM';
    const month = searchParams.get('month') || format(new Date(), 'yyyy-MM');

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const prices = generateCalendarPrices(origin, destination, month);

    // Get next month too
    const nextMonthDate = addDays(new Date(`${month}-15`), 30);
    const nextMonth = format(nextMonthDate, 'yyyy-MM');
    const nextMonthPrices = generateCalendarPrices(origin, destination, nextMonth);

    return NextResponse.json({
        success: true,
        data: {
            origin,
            destination,
            months: {
                [month]: prices,
                [nextMonth]: nextMonthPrices,
            },
            cheapestDate: Object.entries(prices)
                .filter(([_, data]) => data.available)
                .sort((a, b) => a[1].price - b[1].price)[0]?.[0],
            currency: 'INR',
        },
    });
}
