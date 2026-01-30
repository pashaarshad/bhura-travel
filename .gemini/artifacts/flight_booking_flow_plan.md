# Flight Booking Flow - Complete Implementation Plan

## Overview
Implement a complete 5-step flight booking journey from flight selection to payment confirmation.
All data is demo/mock - no real payments or bookings are made.

---

## User Journey Flow

```
Search Results → Select Flight → Review & Add-ons → Passenger Details → Seat Selection → Payment → Confirmation
```

---

## Step-by-Step Breakdown

### Step 1: Flight Selection (Existing)
- **Page**: `/flights/search` (already exists)
- **Action**: User clicks "Select" on a flight card
- **Navigation**: Redirects to `/flights/booking?flightId=XXX`

### Step 2: Review & Add-ons
- **Page**: `/flights/booking` (Step 1 of booking)
- **Components**:
  - Flight summary card (departure, arrival, duration, class)
  - Fare breakdown
  - Add-ons selection:
    - Travel Assistance (₹189)
    - Meals Selection
    - Extra Baggage
    - Priority Boarding
- **Sidebar**: Trip Summary with running total

### Step 3: Passenger Details
- **Page**: `/flights/booking` (Step 2)
- **Components**:
  - Passenger form per adult/child:
    - Title (Mr/Mrs/Ms)
    - First & Middle Name
    - Last Name
    - Date of Birth
    - Gender (Male/Female)
    - Special Assistance dropdown
    - Frequent Flyer Number (optional)
  - Contact Details:
    - Country Code + Mobile Number
    - Email ID
  - GST Details (optional, collapsible)
  - EU/Indian citizen age verification
  - Terms & Conditions checkbox
- **Sidebar**: Trip Summary

### Step 4: Seat Selection
- **Page**: `/flights/booking` (Step 3)
- **Components**:
  - Aircraft seat map visualization
  - Seat types legend (XL Extra Legroom, Standard, Occupied)
  - Passenger seat assignment cards
  - Seat pricing display
  - "Skip" option (auto-assign)
- **Sidebar**: Trip Summary with seat costs

### Step 5: Payment
- **Page**: `/flights/booking` (Step 4)
- **Components**:
  - Complete fare breakdown
  - Payment method selection (Demo):
    - Credit/Debit Card
    - UPI
    - Net Banking
    - Wallets
  - Demo card input form
  - Promo code input
  - "Pay Now" button (simulates payment)
- **Sidebar**: Final Trip Summary

### Step 6: Confirmation
- **Page**: `/flights/booking/confirmation`
- **Components**:
  - Success animation/icon
  - Booking reference number (PNR)
  - E-ticket summary
  - Flight details recap
  - Passenger list
  - Download ticket button (PDF placeholder)
  - Email confirmation message
  - "Back to Home" / "View Booking" buttons

---

## Technical Architecture

### File Structure
```
src/
├── app/
│   └── flights/
│       └── booking/
│           ├── page.tsx              # Main booking page (multi-step)
│           └── confirmation/
│               └── page.tsx          # Confirmation page
├── components/
│   └── booking/
│       ├── BookingLayout/
│       │   ├── BookingLayout.tsx     # Layout with stepper
│       │   └── BookingLayout.module.css
│       ├── ProgressStepper/
│       │   ├── ProgressStepper.tsx   # Step indicator
│       │   └── ProgressStepper.module.css
│       ├── TripSummary/
│       │   ├── TripSummary.tsx       # Right sidebar summary
│       │   └── TripSummary.module.css
│       ├── FlightReview/
│       │   ├── FlightReview.tsx      # Step 1: Review flight
│       │   └── FlightReview.module.css
│       ├── AddOns/
│       │   ├── AddOns.tsx            # Add-ons selection
│       │   └── AddOns.module.css
│       ├── PassengerForm/
│       │   ├── PassengerForm.tsx     # Passenger details form
│       │   └── PassengerForm.module.css
│       ├── ContactDetails/
│       │   ├── ContactDetails.tsx    # Contact info form
│       │   └── ContactDetails.module.css
│       ├── SeatSelection/
│       │   ├── SeatSelection.tsx     # Seat map
│       │   ├── SeatMap.tsx           # Aircraft visualization
│       │   └── SeatSelection.module.css
│       ├── PaymentForm/
│       │   ├── PaymentForm.tsx       # Payment UI
│       │   └── PaymentForm.module.css
│       └── BookingConfirmation/
│           ├── BookingConfirmation.tsx
│           └── BookingConfirmation.module.css
├── store/
│   └── bookingStore.ts               # Zustand booking state
├── types/
│   └── booking.ts                    # TypeScript interfaces
└── data/
    └── seatMap.json                  # Mock seat configuration
```

### State Management (bookingStore.ts)
```typescript
interface BookingState {
  // Selected Flight
  selectedFlight: Flight | null;
  
  // Booking Step
  currentStep: 1 | 2 | 3 | 4;
  
  // Passengers
  passengers: Passenger[];
  
  // Seats
  selectedSeats: SeatSelection[];
  
  // Add-ons
  addOns: AddOn[];
  
  // Contact
  contactDetails: ContactDetails;
  
  // Pricing
  baseFare: number;
  taxes: number;
  addOnsCost: number;
  seatsCost: number;
  totalFare: number;
  
  // Actions
  setFlight: (flight: Flight) => void;
  setStep: (step: number) => void;
  addPassenger: (passenger: Passenger) => void;
  selectSeat: (passengerId: string, seat: Seat) => void;
  toggleAddOn: (addOn: AddOn) => void;
  setContactDetails: (details: ContactDetails) => void;
  calculateTotal: () => void;
  resetBooking: () => void;
}
```

### Mock Data Structures

#### Passenger
```typescript
interface Passenger {
  id: string;
  type: 'adult' | 'child' | 'infant';
  title: 'Mr' | 'Mrs' | 'Ms' | 'Master' | 'Miss';
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  specialAssistance?: string;
  frequentFlyerNumber?: string;
}
```

#### Seat
```typescript
interface Seat {
  id: string;           // e.g., "1A", "12F"
  row: number;
  column: string;       // A-F typically
  type: 'standard' | 'xl' | 'exit' | 'blocked';
  price: number;
  isOccupied: boolean;
  isSelected: boolean;
}
```

#### AddOn
```typescript
interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  isSelected: boolean;
  category: 'insurance' | 'meal' | 'baggage' | 'priority';
}
```

---

## UI/UX Design Notes (Based on IndiGo Reference)

### Color Scheme
- Primary Blue: `#0770e3` (Bhura Travel brand)
- Secondary Navy: `#05203c`
- Accent Green: `#00a698` (for success/CTA)
- Warning Yellow: `#f5a623`
- Light Gray: `#f7f8fa` (backgrounds)
- Border Gray: `#e2e8f0`

### Layout
- **Desktop**: Two-column layout
  - Left (70%): Main content/forms
  - Right (30%): Sticky Trip Summary sidebar
- **Mobile**: Single column, summary at bottom as accordion

### Components Style
- Rounded corners (8px)
- Subtle shadows
- Clean form inputs with floating labels
- Progress stepper at top
- Sticky "Next" / "Continue" button

### Seat Map Visualization
- Standard grid layout (3-3 for narrow body, 3-4-3 for wide body)
- Color coding:
  - Available Standard: Light blue border
  - XL/Extra Legroom: Green background
  - Occupied: Gray with X
  - Selected: Filled primary blue
  - Exit Row: Marked with "EXIT" label
- Aisle spacing between columns C and D

---

## Implementation Order

### Phase 1: Foundation (Current Sprint)
1. ✅ Create `bookingStore.ts` with full state structure
2. ✅ Create TypeScript interfaces in `types/booking.ts`
3. ✅ Create `BookingLayout` component with stepper
4. ✅ Create `TripSummary` sidebar component
5. ✅ Update `/flights/search` to link to booking page

### Phase 2: Core Forms
6. Create `PassengerForm` component
7. Create `ContactDetails` component
8. Create booking page Step 1 & 2 views

### Phase 3: Seat Selection
9. Create `SeatMap` visualization component
10. Create `SeatSelection` wrapper with passenger cards
11. Create mock seat data JSON
12. Implement seat selection logic

### Phase 4: Payment & Confirmation
13. Create `PaymentForm` component (demo)
14. Create `BookingConfirmation` page
15. Generate mock PNR/booking reference
16. Add success animations

### Phase 5: Polish
17. Responsive design for all components
18. Form validation
19. Error states
20. Loading states
21. Animations and transitions

---

## Demo Data Generation

### Flight Selection
- When user selects a flight, pass flight data via URL params or store
- Generate random but realistic:
  - Flight number (6E XXXX for IndiGo style)
  - Gate numbers
  - Terminal info

### Seat Map
- Pre-generate seat map for common aircraft types:
  - A320 (180 seats, 3-3 configuration)
  - B737 (189 seats, 3-3 configuration)
- Randomly mark ~40% seats as occupied on each load

### Pricing
- Base fare: From search results
- Taxes: 12% of base fare
- Seat prices:
  - Standard: ₹0 (included)
  - Extra Legroom: ₹400-800
  - Front rows: ₹300-500
- Add-ons:
  - Travel Insurance: ₹189
  - Meal: ₹250-450
  - Extra Baggage (15kg): ₹1,200
  - Priority Boarding: ₹499

### Payment
- Simulate 2-3 second processing delay
- Always succeed (for demo)
- Generate 6-character alphanumeric PNR

---

## Accessibility Considerations
- ARIA labels on all form inputs
- Keyboard navigation for seat selection
- Focus management between steps
- Screen reader announcements for price updates
- High contrast mode support

---

## Next Steps
1. Start with `bookingStore.ts` implementation
2. Build `BookingLayout` and `ProgressStepper`
3. Create the main booking page structure
4. Implement each step component

---

*This plan will be updated as implementation progresses.*
