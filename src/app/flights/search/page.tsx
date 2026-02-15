'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { format, parseISO, addDays } from 'date-fns';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { FlightCardSkeleton } from '@/components/common/Skeleton';
import { useToast } from '@/components/common/Toast';
import { CompactSearchWidget } from '@/components/search/CompactSearchWidget';
import styles from './page.module.css';

// Mock flight data (will be replaced with API call)
interface FlightLeg {
    airline: string;
    airlineLogo: string;
    departureTime: string;
    arrivalTime: string;
    departureAirport: string;
    arrivalAirport: string;
    duration: string;
    stops: number;
}

interface BookingOption {
    platform: string;
    logo: string;
    color: string;
    link: string;
}

interface FlightResult {
    id: string;
    outbound: FlightLeg;
    inbound?: FlightLeg;
    price: number;
    currency: string;
    deepLink: string;
    bookingOptions?: BookingOption[];
    provider?: string;
}

// Airlines data with online logo URLs
const AIRLINES: Record<string, { name: string; color: string; logo: string }> = {
    '6E': { name: 'IndiGo', color: '#0C2D83', logo: 'https://images.kiwi.com/airlines/64/6E.png' },
    'AI': { name: 'Air India', color: '#DA2128', logo: 'https://images.kiwi.com/airlines/64/AI.png' },
    'UK': { name: 'Vistara', color: '#50286B', logo: 'https://images.kiwi.com/airlines/64/UK.png' },
    'SG': { name: 'SpiceJet', color: '#FF0000', logo: 'https://images.kiwi.com/airlines/64/SG.png' },
    'QP': { name: 'Akasa Air', color: '#FF6B35', logo: 'https://images.kiwi.com/airlines/64/QP.png' },
    'I5': { name: 'AirAsia India', color: '#FF0000', logo: 'https://images.kiwi.com/airlines/64/I5.png' },
    'IX': { name: 'Air India Express', color: '#E8351E', logo: 'https://images.kiwi.com/airlines/64/IX.png' },
    'EK': { name: 'Emirates', color: '#D71921', logo: 'https://images.kiwi.com/airlines/64/EK.png' },
    'QR': { name: 'Qatar Airways', color: '#5C0632', logo: 'https://images.kiwi.com/airlines/64/QR.png' },
};

// Generate mock flights
function generateMockFlights(origin: string, destination: string): FlightResult[] {
    const airlines = Object.keys(AIRLINES);
    const flights: FlightResult[] = [];

    for (let i = 0; i < 15; i++) {
        const airlineCode = airlines[Math.floor(Math.random() * airlines.length)];
        const depHour = 6 + Math.floor(Math.random() * 16);
        const durationHrs = 1 + Math.floor(Math.random() * 3);
        const durationMins = Math.floor(Math.random() * 60);
        const arrHour = (depHour + durationHrs) % 24;
        const stops = Math.random() > 0.7 ? 1 : 0;

        flights.push({
            id: `flight-${i}`,
            outbound: {
                airline: airlineCode,
                airlineLogo: AIRLINES[airlineCode]?.logo || `https://images.kiwi.com/airlines/64/${airlineCode}.png`,
                departureTime: `${String(depHour).padStart(2, '0')}:${Math.random() > 0.5 ? '00' : '30'}`,
                arrivalTime: `${String(arrHour).padStart(2, '0')}:${Math.random() > 0.5 ? '15' : '45'}`,
                departureAirport: origin,
                arrivalAirport: destination,
                duration: `${durationHrs}h ${durationMins}m`,
                stops,
            },
            price: 3500 + Math.floor(Math.random() * 12000),
            currency: 'INR',
            deepLink: '#',
            provider: 'mock',
        });
    }

    return flights.sort((a, b) => a.price - b.price);
}

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const { showToast } = useToast();

    // Get search params
    const origin = searchParams.get('origin') || 'DEL';
    const originName = searchParams.get('originName') || 'New Delhi';
    const destination = searchParams.get('destination') || 'BOM';
    const destinationName = searchParams.get('destinationName') || 'Mumbai';
    const departureDate = searchParams.get('departureDate') || format(new Date(), 'yyyy-MM-dd');
    const returnDate = searchParams.get('returnDate');
    const adults = parseInt(searchParams.get('adults') || '1');
    const cabinClass = searchParams.get('cabinClass') || 'economy';

    // Redirect to external booking platform (affiliate routing)
    const handleBookVia = (link: string, platform: string) => {
        if (link && link !== '#') {
            window.open(link, '_blank', 'noopener,noreferrer');
            showToast(`Redirecting to ${platform}...`, 'success');
        } else {
            showToast('Booking link not available', 'error');
        }
    };

    const handleSelectFlight = (flight: FlightResult) => {
        if (flight.bookingOptions && flight.bookingOptions.length > 0) {
            handleBookVia(flight.bookingOptions[0].link, flight.bookingOptions[0].platform);
        } else if (flight.deepLink && flight.deepLink !== '#') {
            window.open(flight.deepLink, '_blank', 'noopener,noreferrer');
        } else {
            const fallbackUrl = `https://www.google.com/travel/flights?q=flights+from+${origin}+to+${destination}`;
            window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
            showToast('Redirecting to Google Flights...', 'success');
        }
    };

    // State
    const [isMounted, setIsMounted] = useState(false);
    const [flights, setFlights] = useState<FlightResult[]>([]);
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [selectedDateIndex, setSelectedDateIndex] = useState(3);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    const [filters, setFilters] = useState({
        stops: { direct: true, oneStop: true, twoPlus: true },
        airlines: Object.keys(AIRLINES).reduce((acc, key) => ({ ...acc, [key]: true }), {} as Record<string, boolean>),
        departureTimeRange: [0, 24],
        priceRange: [0, 20000],
    });
    const [sortBy, setSortBy] = useState<'best' | 'price' | 'duration'>('best');

    // Generate date options
    const dateOptions = Array.from({ length: 7 }, (_, i) => {
        // Use a stable base date if departureDate is not yet available to avoid SSR mismatch
        const baseDate = departureDate ? parseISO(departureDate) : new Date(2025, 0, 1);
        const date = addDays(baseDate, i - 3);
        const dateStr = format(date, 'yyyy-MM-dd');

        const seed = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const deterministicRandom = (Math.sin(seed) + 1) / 2;

        return {
            date: dateStr,
            display: isMounted ? format(date, 'd MMM') : '...',
            dayName: isMounted ? format(date, 'EEE') : '...',
            price: 5000 + Math.floor(deterministicRandom * 5000),
        };
    });

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setProgress(0);

        // Simulate progress bar while waiting for real API
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) return prev;
                return prev + Math.floor(Math.random() * 5) + 1;
            });
        }, 200);

        const fetchFlights = async () => {
            try {
                const params = new URLSearchParams({
                    origin,
                    destination,
                    departureDate,
                    adults: String(adults),
                    cabinClass,
                });
                if (returnDate) params.append('returnDate', returnDate);

                const response = await fetch(`/api/flight_search.php?${params.toString()}`);
                const result = await response.json();

                if (!isMounted) return;

                if (result.success && result.data.flights) {
                    setFlights(result.data.flights);

                    // Update airlines filter to include any new airlines found in results
                    const foundAirlines = Array.from(new Set(result.data.flights.map((f: any) => f.outbound.airline)));
                    setFilters(prev => ({
                        ...prev,
                        airlines: foundAirlines.reduce((acc: Record<string, boolean>, code) => ({
                            ...acc,
                            [code as string]: true
                        }), { ...prev.airlines } as Record<string, boolean>)
                    }));

                    showToast(`Found ${result.data.flights.length} flights`, 'success');
                } else {
                    throw new Error(result.error || 'Failed to fetch flights');
                }
            } catch (error) {
                console.error('Search error:', error);
                if (isMounted) {
                    showToast('Error searching for flights. Showing demo results.', 'error');
                    // Fallback to local mock only on hard failure
                    setFlights(generateMockFlights(origin, destination));
                }
            } finally {
                if (isMounted) {
                    setProgress(100);
                    setLoading(false);
                    clearInterval(interval);
                }
            }
        };

        fetchFlights();

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [origin, destination, departureDate, returnDate, adults, cabinClass, showToast]);

    const filteredFlights = flights.filter((flight) => {
        // Filter by stops
        if (flight.outbound.stops === 0 && !filters.stops.direct) return false;
        if (flight.outbound.stops === 1 && !filters.stops.oneStop) return false;
        if (flight.outbound.stops >= 2 && !filters.stops.twoPlus) return false;

        // Filter by airline
        if (!filters.airlines[flight.outbound.airline]) return false;

        // Filter by price
        if (flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1]) return false;

        // Filter by departure time
        const depHour = parseInt(flight.outbound.departureTime.split(':')[0]);
        if (depHour < filters.departureTimeRange[0] || depHour > filters.departureTimeRange[1]) return false;

        return true;
    });

    const sortedFlights = [...filteredFlights].sort((a, b) => {
        if (sortBy === 'price') return a.price - b.price;
        if (sortBy === 'duration') {
            const aDur = parseInt(a.outbound.duration);
            const bDur = parseInt(b.outbound.duration);
            return aDur - bDur;
        }
        return a.price - b.price; // Default: best (price)
    });

    return (
        <div className={styles.page}>
            <Header />

            {/* Search Widget - Compact for Result Page via CSS override module if needed, or defaults */}
            <CompactSearchWidget />

            {/* Date Carousel */}
            <div className={styles.dateCarousel}>
                {dateOptions.map((opt, i) => (
                    <button
                        key={opt.date}
                        className={`${styles.dateOption} ${i === selectedDateIndex ? styles.active : ''}`}
                        onClick={() => setSelectedDateIndex(i)}
                    >
                        <div className={styles.dateRange}>{opt.dayName}, {opt.display}</div>
                        <div className={styles.datePrice}>₹{opt.price.toLocaleString('en-IN')}</div>
                    </button>
                ))}
                <button className={styles.dateOption}>
                    <div className={styles.dateRange}>Flexible dates</div>
                </button>
            </div>

            <div className={styles.content}>
                {/* Filters Sidebar */}
                <aside className={styles.filters}>
                    <div className={styles.filterSection}>
                        <button className={styles.priceAlertBtn} suppressHydrationWarning>
                            🔔 Get Price Alerts
                        </button>
                    </div>

                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Stops</h3>
                        <label className={styles.filterOption}>
                            <input
                                type="checkbox"
                                checked={filters.stops.direct}
                                onChange={(e) => setFilters({ ...filters, stops: { ...filters.stops, direct: e.target.checked } })}
                            />
                            <span>Direct</span>
                            <span className={styles.airlineOnly}>from ₹{Math.min(...flights.filter(f => f.outbound.stops === 0).map(f => f.price), 9999)}</span>
                        </label>
                        <label className={styles.filterOption}>
                            <input
                                type="checkbox"
                                checked={filters.stops.oneStop}
                                onChange={(e) => setFilters({ ...filters, stops: { ...filters.stops, oneStop: e.target.checked } })}
                            />
                            <span>1 stop</span>
                        </label>
                        <label className={styles.filterOption}>
                            <input
                                type="checkbox"
                                checked={filters.stops.twoPlus}
                                onChange={(e) => setFilters({ ...filters, stops: { ...filters.stops, twoPlus: e.target.checked } })}
                            />
                            <span>2+ stops</span>
                        </label>
                    </div>

                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Baggage</h3>
                        <label className={styles.filterOption}>
                            <input type="checkbox" />
                            <span>Cabin bag</span>
                        </label>
                        <label className={styles.filterOption}>
                            <input type="checkbox" />
                            <span>Checked bag</span>
                        </label>
                    </div>

                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Departure times</h3>
                        <div className={styles.timeSlider}>
                            <div className={styles.sliderLabel}>
                                <span>Outbound</span>
                                <span>{filters.departureTimeRange[0]}:00 - {filters.departureTimeRange[1]}:00</span>
                            </div>
                            {/* Dual slider simulation using two inputs */}
                            <div style={{ position: 'relative', height: '20px' }}>
                                <input
                                    type="range"
                                    min="0"
                                    max="24"
                                    value={filters.departureTimeRange[0]}
                                    onChange={(e) => {
                                        const newMin = Math.min(parseInt(e.target.value), filters.departureTimeRange[1] - 1);
                                        setFilters({ ...filters, departureTimeRange: [newMin, filters.departureTimeRange[1]] });
                                    }}
                                    className={styles.slider}
                                    style={{ position: 'absolute', width: '100%', pointerEvents: 'none', zIndex: 10 }}
                                />
                                <input
                                    type="range"
                                    min="0"
                                    max="24"
                                    value={filters.departureTimeRange[1]}
                                    onChange={(e) => {
                                        const newMax = Math.max(parseInt(e.target.value), filters.departureTimeRange[0] + 1);
                                        setFilters({ ...filters, departureTimeRange: [filters.departureTimeRange[0], newMax] });
                                    }}
                                    className={styles.slider}
                                    style={{ position: 'absolute', width: '100%', pointerEvents: 'none', zIndex: 11 }}
                                />
                                {/* Track background */}
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '0',
                                    right: '0',
                                    height: '4px',
                                    background: '#e5e7eb',
                                    borderRadius: '2px',
                                    transform: 'translateY(-50%)'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        left: `${(filters.departureTimeRange[0] / 24) * 100}%`,
                                        right: `${100 - (filters.departureTimeRange[1] / 24) * 100}%`,
                                        top: 0,
                                        bottom: 0,
                                        background: '#0770e3',
                                        borderRadius: '2px'
                                    }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Airlines</h3>
                        {/* Show all airlines found in results, not just the hardcoded ones */}
                        {Array.from(new Set(flights.map(f => f.outbound.airline))).map((code) => (
                            <label key={code} className={styles.filterOption}>
                                <input
                                    type="checkbox"
                                    checked={filters.airlines[code] !== false}
                                    onChange={(e) => setFilters({
                                        ...filters,
                                        airlines: { ...filters.airlines, [code]: e.target.checked }
                                    })}
                                />
                                <span>{AIRLINES[code]?.name || code}</span>
                                <span className={styles.airlineOnly}>Only</span>
                            </label>
                        ))}
                    </div>
                </aside>

                {/* Results */}
                <main className={styles.results}>
                    {/* Results Header */}
                    {!loading && (
                        <div className={styles.resultsHeader}>
                            <span>{sortedFlights.length} results sorted by <strong>{sortBy}</strong></span>
                            <a href="#" className={styles.showMonth}>Show whole month</a>
                        </div>
                    )}

                    {/* Sort Options */}
                    {!loading && (
                        <div className={styles.sortOptions}>
                            <button
                                className={`${styles.sortBtn} ${sortBy === 'best' ? styles.active : ''}`}
                                onClick={() => setSortBy('best')}
                            >
                                <div className={styles.sortLabel}>Best</div>
                                <div className={styles.sortPrice}>₹{flights[0]?.price.toLocaleString('en-IN') || '-'}</div>
                            </button>
                            <button
                                className={`${styles.sortBtn} ${sortBy === 'price' ? styles.active : ''}`}
                                onClick={() => setSortBy('price')}
                            >
                                <div className={styles.sortLabel}>Cheapest</div>
                                <div className={styles.sortPrice}>₹{flights[0]?.price.toLocaleString('en-IN') || '-'}</div>
                            </button>
                            <button
                                className={`${styles.sortBtn} ${sortBy === 'duration' ? styles.active : ''}`}
                                onClick={() => setSortBy('duration')}
                            >
                                <div className={styles.sortLabel}>Fastest</div>
                                <div className={styles.sortPrice}>{flights[0]?.outbound.duration || '-'}</div>
                            </button>
                        </div>
                    )}

                    {/* Loading State - Progress & Skeletons */}
                    {loading && (
                        <>
                            <div className={styles.progressBarContainer}>
                                <div className={styles.progressText}>
                                    <div className={styles.progressBarSpinner}></div>
                                    (Checked {progress} of 45 providers)
                                    <a href="#" className={styles.showMonth} style={{ marginLeft: 'auto' }}>Show whole month</a>
                                </div>
                                <div className={styles.progressBarTrack}>
                                    <div className={styles.progressBarFill} style={{ width: `${(progress / 45) * 100}%` }}></div>
                                </div>
                            </div>

                            <div className={styles.loadingSkeletons}>
                                <FlightCardSkeleton />
                                <FlightCardSkeleton />
                                <FlightCardSkeleton />
                                <FlightCardSkeleton />
                                <FlightCardSkeleton />
                            </div>
                        </>
                    )}

                    {/* Flight Cards */}
                    {!loading && sortedFlights.map((flight) => (
                        <div key={flight.id} className={styles.flightCard}>
                            <div className={styles.flightInfo}>
                                {/* Outbound */}
                                <div className={styles.flightLeg}>
                                    <div className={styles.airlineBadge}>
                                        <img
                                            src={AIRLINES[flight.outbound.airline]?.logo || `https://images.kiwi.com/airlines/64/${flight.outbound.airline}.png`}
                                            alt={AIRLINES[flight.outbound.airline]?.name || flight.outbound.airline}
                                            style={{ height: '36px', maxWidth: '80px', objectFit: 'contain' }}
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                        <span style={{
                                            fontSize: '11px',
                                            fontWeight: 600,
                                            color: AIRLINES[flight.outbound.airline]?.color || '#333',
                                            marginLeft: '8px',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            {AIRLINES[flight.outbound.airline]?.name || flight.outbound.airline}
                                        </span>
                                    </div>
                                    <div className={styles.legDetails}>
                                        <div className={styles.legTime}>
                                            <strong>{flight.outbound.departureTime}</strong>
                                            <span className={styles.airportCode}>{flight.outbound.departureAirport}</span>
                                        </div>
                                        <div className={styles.legDuration}>
                                            <span>{flight.outbound.duration}</span>
                                            <div className={styles.durationLine}></div>
                                            <span className={styles.stopsLabel}>
                                                {flight.outbound.stops === 0 ? 'Direct' : `${flight.outbound.stops} stop`}
                                            </span>
                                        </div>
                                        <div className={styles.legTime}>
                                            <strong>{flight.outbound.arrivalTime}</strong>
                                            <span className={styles.airportCode}>{flight.outbound.arrivalAirport}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Return (if round trip) */}
                                {flight.inbound && (
                                    <div className={styles.flightLeg}>
                                        <div className={styles.airlineBadge}>
                                            <img
                                                src={AIRLINES[flight.inbound.airline]?.logo || `https://images.kiwi.com/airlines/64/${flight.inbound.airline}.png`}
                                                alt={AIRLINES[flight.inbound.airline]?.name || flight.inbound.airline}
                                                style={{ height: '28px', maxWidth: '60px', objectFit: 'contain' }}
                                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                            />
                                            <span style={{
                                                fontSize: '11px',
                                                fontWeight: 600,
                                                color: AIRLINES[flight.inbound.airline]?.color || '#333',
                                                marginLeft: '8px',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                {AIRLINES[flight.inbound.airline]?.name || flight.inbound.airline}
                                            </span>
                                        </div>
                                        <div className={styles.legDetails}>
                                            <div className={styles.legTime}>
                                                <strong>{flight.inbound.departureTime}</strong>
                                                <span className={styles.airportCode}>{flight.inbound.departureAirport}</span>
                                            </div>
                                            <div className={styles.legDuration}>
                                                <span>{flight.inbound.duration}</span>
                                                <div className={styles.durationLine}></div>
                                                <span className={styles.stopsLabel}>
                                                    {flight.inbound.stops === 0 ? 'Direct' : `${flight.inbound.stops} stop`}
                                                </span>
                                            </div>
                                            <div className={styles.legTime}>
                                                <strong>{flight.inbound.arrivalTime}</strong>
                                                <span className={styles.airportCode}>{flight.inbound.arrivalAirport}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className={styles.flightPrice}>
                                <button className={styles.favoriteBtn}>♡</button>
                                <div className={styles.priceAmount}>
                                    <span className={styles.dealCount}>
                                        {flight.bookingOptions ? flight.bookingOptions.length : 1} deal{(flight.bookingOptions?.length || 1) > 1 ? 's' : ''} from
                                    </span>
                                    <strong>
                                        {flight.currency === 'INR' ? '₹' : flight.currency + ' '}
                                        {flight.price.toLocaleString(flight.currency === 'INR' ? 'en-IN' : 'en-US')}
                                    </strong>
                                </div>

                                {/* Single booking button with platform name */}
                                {(() => {
                                    const options = flight.bookingOptions || [];
                                    // Pick one platform per flight (rotate based on flight index)
                                    const flightIndex = sortedFlights.indexOf(flight);
                                    const primaryOption = options.length > 0
                                        ? options[flightIndex % options.length]
                                        : null;
                                    return primaryOption ? (
                                        <div style={{ width: '100%' }}>
                                            <button
                                                className={styles.selectBtn}
                                                onClick={() => handleBookVia(primaryOption.link, primaryOption.platform)}
                                                suppressHydrationWarning
                                            >
                                                Book Now →
                                            </button>
                                            {/* Platform source label (testing) */}
                                            <div style={{
                                                fontSize: '10px',
                                                color: primaryOption.color,
                                                textAlign: 'center',
                                                marginTop: '4px',
                                                fontWeight: 500,
                                            }}>
                                                {primaryOption.logo} via {primaryOption.platform}
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            className={styles.selectBtn}
                                            onClick={() => handleSelectFlight(flight)}
                                            suppressHydrationWarning
                                        >
                                            Book Now →
                                        </button>
                                    );
                                })()}
                            </div>
                        </div>
                    ))}

                    {/* No Results */}
                    {!loading && sortedFlights.length === 0 && (
                        <div className={styles.noResults}>
                            <p>No flights found matching your criteria.</p>
                            <button onClick={() => setFilters({
                                stops: { direct: true, oneStop: true, twoPlus: true },
                                airlines: Array.from(new Set(flights.map(f => f.outbound.airline))).reduce((acc, code) => ({
                                    ...acc,
                                    [code]: true
                                }), {} as Record<string, boolean>),
                                departureTimeRange: [0, 24],
                                priceRange: [0, 20000],
                            })}>
                                Reset Filters
                            </button>
                        </div>
                    )}

                    {/* Track Prices CTA */}
                    <div className={styles.trackPrices}>
                        <div className={styles.trackContent}>
                            <h3>Like these flights?</h3>
                            <p>We&apos;ll let you know when prices go up or down.</p>
                            <button className={styles.trackBtn} suppressHydrationWarning>Track prices</button>
                        </div>
                        <div className={styles.trackImage}>📱</div>
                    </div>
                </main>

                {/* Right Sidebar - Hotels Promo */}
                <aside className={styles.sidebar}>
                    <div className={styles.promoCard}>
                        <div className={styles.promoLogos}>
                            <span>B</span>
                            <span>Trip</span>
                            <span>♦</span>
                        </div>
                        <h3>Found flights? Now find a hotel</h3>
                        <p>Get results from all the top hotel sites right here on Bhura Travel.</p>
                        <button className={styles.promoBtn} suppressHydrationWarning>Explore hotels</button>
                    </div>
                </aside>
            </div >

            <Footer />
        </div >
    );
}

export default function FlightSearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResultsContent />
        </Suspense>
    );
}
