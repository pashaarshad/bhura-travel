# 🎨 BHURAR TRAVEL - Complete UI/UX Design Specification
## Professional International Flight Booking Platform
### Design Generation Prompt v2.0

---

# MASTER DESIGN BRIEF

You are creating a world-class, professional flight booking platform called **"Bhurar Travel"** that competes directly with Skyscanner, Kayak, Google Flights, Momondo, and Kiwi.com. This is NOT a simple travel blog or budget travel site. This is a **premium, international flight-tech platform** designed for sophisticated global travelers who expect excellence, trust, and seamless booking experiences.

The design must feel like it was created by a top-tier design agency (like Pentagram, Ramotion, or Fantasy) for a billion-dollar travel tech company. Every pixel must be intentional. Every interaction must feel premium. Every screen must inspire confidence and trust.

---

# SECTION 1: BRAND IDENTITY & PHILOSOPHY

## 1.1 Brand Essence

**Brand Name:** Bhurar Travel
**Tagline:** "Travel with Trust" | "Your Journey, Our Commitment" | "Fly Smarter, Book Better"
**Brand Personality:** 
- Professional yet approachable
- Trustworthy and reliable
- Modern and innovative
- Global and inclusive
- Premium but accessible

**Brand Values:**
1. **Trust** - Every interaction builds confidence
2. **Transparency** - No hidden fees, clear information
3. **Excellence** - Premium experience at every touchpoint
4. **Innovation** - Cutting-edge technology and design
5. **Global** - Designed for international travelers worldwide

## 1.2 Target Audience - International Travelers

### Primary Users:
- **Business Travelers (35-55 years)**
  - Frequent flyers, value time over money
  - Need quick booking, loyalty programs, business class options
  - Use desktop during work, mobile during travel
  - Countries: USA, UK, Germany, UAE, Singapore, Australia

- **Affluent Leisure Travelers (28-45 years)**
  - Book premium economy or business class
  - Research extensively before booking
  - Value reviews, flexibility, and customer service
  - Countries: USA, Canada, UK, France, Japan, South Korea

- **Digital Nomads & Solo Travelers (25-40 years)**
  - Price-conscious but value good UX
  - Book frequently, use mobile primarily
  - Want flexible dates, multi-city options
  - Countries: Worldwide, remote workers

- **Family Travelers (35-50 years)**
  - Book for groups (2-6 passengers)
  - Need baggage info, child policies, seat selection
  - Value safety ratings and airline reputation
  - Countries: USA, UK, Australia, Middle East

### User Expectations:
- **Speed**: Results in under 3 seconds
- **Clarity**: Understand everything at a glance
- **Trust**: Feel secure sharing payment info
- **Control**: Easy filtering, sorting, comparison
- **Mobile-First**: Seamless mobile experience
- **Accessibility**: Works for all abilities

## 1.3 Competitive Analysis - Design Inspiration

### Skyscanner (Primary Reference)
- Clean, minimalist search interface
- Color-coded price calendar
- Excellent mobile experience
- Trust indicators throughout
- **Adopt**: Search widget style, result cards, filter UX

### Google Flights (Secondary Reference)
- Ultra-fast performance perception
- Excellent sorting and filtering
- Price tracking feature
- Timeline view for flights
- **Adopt**: Speed indicators, date flexibility, price graphs

### Kayak (Tertiary Reference)
- Comprehensive filtering options
- Price alerts and predictions
- Multi-stop flight builder
- **Adopt**: Advanced filters, price prediction badges

### Emirates/Singapore Airlines (Premium Reference)
- Luxury feel throughout
- High-quality imagery
- Premium color palette
- Attention to typography
- **Adopt**: Premium feel, attention to detail, luxury touches

---

# SECTION 2: COLOR SYSTEM & VISUAL LANGUAGE

## 2.1 Primary Brand Colors (EXACT SPECIFICATIONS)

### Deep Navy Blue - Primary Background
```
HEX: #081B3A
RGB: 8, 27, 58
HSL: 217°, 76%, 13%
Usage: Main backgrounds, headers, footers, modals
Emotion: Trust, stability, professionalism, aviation
```

### Rich Navy - Secondary Background
```
HEX: #0A2A66
RGB: 10, 42, 102
HSL: 219°, 82%, 22%
Usage: Cards, sections, elevated surfaces, forms
Emotion: Depth, sophistication, premium feel
```

### Electric Cyan - Primary Accent (HERO COLOR)
```
HEX: #19E6FF
RGB: 25, 230, 255
HSL: 187°, 100%, 55%
Usage: CTAs, prices, highlights, active states, important info
Emotion: Energy, technology, clarity, action
```

### Vibrant Blue - Secondary Accent
```
HEX: #1FA2FF
RGB: 31, 162, 255
HSL: 205°, 100%, 56%
Usage: Links, secondary buttons, hover states, gradients
Emotion: Reliability, connectivity, sky, flight
```

### Royal Purple - Tertiary Accent
```
HEX: #6A4CFF
RGB: 106, 76, 255
HSL: 250°, 100%, 65%
Usage: Premium badges, special offers, gradient endings
Emotion: Luxury, premium, exclusive, reward
```

### Cloud White - Text & Highlights
```
HEX: #EAF6FF
RGB: 234, 246, 255
HSL: 206°, 100%, 96%
Usage: Primary text on dark backgrounds, highlights
Emotion: Clarity, openness, breathability
```

### Muted Silver Blue - Secondary Text
```
HEX: #8FAED6
RGB: 143, 174, 214
HSL: 214°, 43%, 70%
Usage: Labels, placeholders, secondary information
Emotion: Subtlety, guidance, support
```

## 2.2 Semantic Colors

### Success Green
```
HEX: #00E676
RGB: 0, 230, 118
Usage: Confirmations, available seats, best prices, success states
```

### Warning Amber
```
HEX: #FFAB00
RGB: 255, 171, 0
Usage: Limited availability, price increases, attention needed
```

### Error Red
```
HEX: #FF5252
RGB: 255, 82, 82
Usage: Errors, sold out, cancellations, urgent warnings
```

### Info Blue
```
HEX: #40C4FF
RGB: 64, 196, 255
Usage: Tips, information, help text, notifications
```

## 2.3 Signature Gradient (BRAND IDENTITY)

### Primary CTA Gradient
```css
background: linear-gradient(135deg, #19E6FF 0%, #1FA2FF 45%, #6A4CFF 100%);
```
**Usage:** Primary buttons, hero elements, active tabs, success icons
**Effect:** Creates a premium, dynamic, tech-forward appearance

### Subtle Background Gradient
```css
background: linear-gradient(180deg, #081B3A 0%, #0A2A66 50%, #081B3A 100%);
```
**Usage:** Page backgrounds, large sections

### Glass Effect
```css
background: rgba(10, 42, 102, 0.85);
backdrop-filter: blur(20px);
border: 1px solid rgba(25, 230, 255, 0.15);
```
**Usage:** Cards, overlays, modals, dropdowns

## 2.4 Color Psychology for International Users

| Region | Color Preferences | Implementation |
|--------|-------------------|----------------|
| **Western (US, EU)** | Blue = Trust, Professional | Primary navy works perfectly |
| **Middle East** | Blue/Green = Prosperity | Add subtle green accents for success |
| **East Asia** | Blue = Technology, Calm | Works well, avoid excessive red |
| **India** | Vibrant colors expected | Cyan and purple provide vibrancy |
| **South America** | Warm, energetic | Purple and cyan provide energy |

---

# SECTION 3: TYPOGRAPHY SYSTEM

## 3.1 Font Families

### Primary Headings: Poppins
```
Google Fonts: https://fonts.google.com/specimen/Poppins
Weights: 600 (SemiBold), 700 (Bold)
Character: Modern, geometric, confident, tech-forward
Fallback: 'Segoe UI', 'SF Pro Display', system-ui
```

### Body Text: Inter
```
Google Fonts: https://fonts.google.com/specimen/Inter
Weights: 400 (Regular), 500 (Medium), 600 (SemiBold)
Character: Highly legible, neutral, professional
Fallback: 'Segoe UI', 'Roboto', system-ui
```

### Monospace (Prices, Codes): JetBrains Mono
```
Google Fonts: https://fonts.google.com/specimen/JetBrains+Mono
Weight: 500 (Medium), 700 (Bold)
Usage: PNR codes, flight numbers, prices, times
```

## 3.2 Type Scale

### Desktop Type Scale
```
Hero Title:     72px / 80px line-height / -0.02em tracking / Poppins Bold
Page Title:     48px / 56px line-height / -0.01em tracking / Poppins Bold
Section Title:  32px / 40px line-height / 0 tracking / Poppins SemiBold
Card Title:     24px / 32px line-height / 0 tracking / Poppins SemiBold
Subtitle:       20px / 28px line-height / 0 tracking / Inter Medium
Body Large:     18px / 28px line-height / 0 tracking / Inter Regular
Body:           16px / 24px line-height / 0 tracking / Inter Regular
Body Small:     14px / 20px line-height / 0 tracking / Inter Regular
Caption:        12px / 16px line-height / 0.01em tracking / Inter Medium
Overline:       11px / 16px line-height / 0.1em tracking / Inter SemiBold UPPERCASE
```

### Mobile Type Scale (Reduce by ~20%)
```
Hero Title:     48px / 56px line-height
Page Title:     32px / 40px line-height
Section Title:  24px / 32px line-height
Card Title:     20px / 28px line-height
Subtitle:       18px / 26px line-height
Body Large:     16px / 24px line-height
Body:           15px / 22px line-height
Body Small:     13px / 18px line-height
Caption:        11px / 16px line-height
```

## 3.3 Typography Styling Rules

### Headings on Dark Background
```css
color: #EAF6FF;
text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
```

### Highlighted Text (Within Headings)
```css
background: linear-gradient(135deg, #19E6FF 0%, #1FA2FF 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

### Price Display
```css
font-family: 'JetBrains Mono', monospace;
font-weight: 700;
color: #19E6FF;
font-size: 28px;
text-shadow: 0 0 20px rgba(25, 230, 255, 0.3);
```

### Flight Time Display
```css
font-family: 'JetBrains Mono', monospace;
font-weight: 600;
font-size: 24px;
color: #EAF6FF;
```

---

# SECTION 4: SPACING & LAYOUT SYSTEM

## 4.1 Spacing Scale (8px Base Unit)

```
--space-xxs:  4px   (0.5 unit)  - Tight inline spacing
--space-xs:   8px   (1 unit)    - Icon gaps, small padding
--space-sm:   12px  (1.5 units) - Compact list spacing
--space-md:   16px  (2 units)   - Standard padding
--space-lg:   24px  (3 units)   - Section padding
--space-xl:   32px  (4 units)   - Large component spacing
--space-2xl:  48px  (6 units)   - Section margins
--space-3xl:  64px  (8 units)   - Major section gaps
--space-4xl:  96px  (12 units)  - Hero spacing
--space-5xl:  128px (16 units)  - Page section gaps
```

## 4.2 Grid System

### Desktop (1440px design width)
```
Container Max Width: 1280px
Columns: 12
Gutter: 24px
Margin: 80px (each side)
```

### Tablet (768px - 1024px)
```
Container: Full width - 48px margin
Columns: 8
Gutter: 20px
Margin: 24px
```

### Mobile (320px - 767px)
```
Container: Full width - 32px margin
Columns: 4
Gutter: 16px
Margin: 16px
```

## 4.3 Border Radius System

```
--radius-none: 0px      - Flat edges (tabs, badges)
--radius-sm:   4px      - Small buttons, inputs
--radius-md:   8px      - Standard buttons, small cards
--radius-lg:   12px     - Cards, containers
--radius-xl:   16px     - Large cards, modals
--radius-2xl:  24px     - Hero containers, featured cards
--radius-full: 9999px   - Pills, avatars, circular buttons
```

## 4.4 Shadow System

### Elevation Levels
```css
/* Level 1 - Subtle lift (cards at rest) */
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.1);

/* Level 2 - Cards, dropdowns */
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.15);

/* Level 3 - Modals, overlays */
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.2);

/* Level 4 - Floating elements */
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.25);

/* Glow Effects - For CTAs and highlights */
--glow-cyan: 0 0 30px rgba(25, 230, 255, 0.4);
--glow-cyan-strong: 0 0 50px rgba(25, 230, 255, 0.6);
--glow-purple: 0 0 30px rgba(106, 76, 255, 0.4);
```

### Card Shadow on Dark Background
```css
box-shadow: 
  0 4px 20px rgba(0, 0, 0, 0.3),
  0 0 0 1px rgba(25, 230, 255, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, 0.05);
```

---

# SECTION 5: COMPONENT DESIGN SPECIFICATIONS

## 5.1 Navigation Header

### Structure (Desktop)
```
Height: 72px
Background: #081B3A with subtle grid pattern overlay
Position: Fixed top, full width
Z-index: 1000
Border-bottom: 1px solid rgba(25, 230, 255, 0.1)
Backdrop-filter: blur(10px)
```

### Logo Section (Left)
```
Logo: Bhurar compass icon + wordmark
Icon Size: 40px × 40px
Wordmark: "Bhurar" in Poppins Bold 24px
Color: Gradient text (#19E6FF → #6A4CFF)
Hover: Subtle glow effect
```

### Navigation Links (Center)
```
Items: Flights | Hotels | Car Hire | Explore
Typography: Inter Medium 15px
Color: #8FAED6 (default) → #EAF6FF (hover) → #19E6FF (active)
Spacing: 32px between items
Active Indicator: 2px gradient line under active item
Hover: Background pill with subtle cyan glow
```

### Right Section
```
Items: Currency Selector | Language | Help | Login/Account
Currency: Dropdown with flag icons (USD, EUR, GBP, AED, INR)
Language: EN, FR, DE, ES, AR, ZH, JA
Login Button: 
  - Default: Ghost button with cyan border
  - Hover: Fill with gradient, dark text
  - Size: 40px height, 16px horizontal padding
```

### Mobile Header
```
Height: 64px
Logo: Icon only (no wordmark)
Hamburger Menu: Right side, 24px icon
Menu: Full-screen overlay slide from right
```

## 5.2 Search Widget (Hero Component)

### Container
```
Background: rgba(10, 42, 102, 0.9)
Backdrop-filter: blur(20px)
Border-radius: 20px
Padding: 32px
Border: 1px solid rgba(25, 230, 255, 0.2)
Box-shadow: 
  0 20px 60px rgba(0, 0, 0, 0.4),
  0 0 100px rgba(25, 230, 255, 0.1)
Max-width: 1000px
Margin: 0 auto
```

### Trip Type Tabs
```
Options: Round Trip | One Way | Multi-City
Style: Pill-shaped toggle group
Active: Gradient background, dark text
Inactive: Transparent, muted text
Transition: 200ms ease-out
```

### Airport Input Fields
```
Layout: From → Swap Button → To
Field Height: 64px
Background: rgba(8, 27, 58, 0.8)
Border: 2px solid rgba(25, 230, 255, 0.2)
Border-radius: 12px
Focus: Border color → #19E6FF, glow effect
```

### Airport Input Content
```
Label: "From" / "To" - 11px uppercase, muted color
Airport Code: 28px Poppins Bold, white
City Name: 14px Inter Regular, muted
Placeholder: "Search airports or cities"
```

### Swap Button
```
Size: 48px × 48px
Shape: Circle
Background: Gradient
Icon: Swap arrows, 20px, dark
Position: Overlapping between From/To fields
Hover: Scale 1.1, stronger glow
Animation: Rotate 180° on click
```

### Date Picker
```
Fields: Departure Date | Return Date (if round trip)
Height: 64px
Format: "Wed, 15 Jan" (short) / "Wednesday, 15 January 2025" (expanded)
Calendar: Jet-day grid with price indicators
Price Colors: 
  - Green: Cheapest fares
  - Yellow: Average fares
  - Red: Expensive fares
Weekend Highlighting: Subtle background difference
```

### Travelers & Class Selector
```
Format: "2 Adults, 1 Child · Business"
Dropdown Contents:
  - Adults (18+): Counter (1-9)
  - Children (2-17): Counter (0-9)
  - Infants (0-2): Counter (0-4, ≤ adults)
  - Cabin Class: Economy | Premium Economy | Business | First
```

### Search Button
```
Width: 100% or prominent right position
Height: 64px
Background: Signature gradient
Text: "Search Flights" + Airplane icon
Font: Poppins Bold 18px
Color: #081B3A (dark text on gradient)
Hover: Translate Y -2px, stronger glow
Active: Scale 0.98
Animation: Subtle pulse on idle (optional)
```

## 5.3 Flight Search Results Page

### Layout Structure
```
Desktop: Left Filters (280px) | Right Results (flex)
Tablet: Collapsible filters → Full-width results
Mobile: Floating filter button → Bottom sheet filters
```

### Results Header
```
Content: "247 flights found · Delhi (DEL) → London (LHR) · Wed, 15 Jan"
Sort By: Price (Low-High) | Duration | Departure Time | Arrival Time | Best
View Toggle: List View | Grid View
```

### Filter Sidebar

#### Price Filter
```
Type: Dual-handle range slider
Track Color: Gradient
Handle: White circle with shadow
Display: "₹15,000 - ₹45,000"
Histogram: Optional background showing price distribution
```

#### Stops Filter
```
Options: 
  □ Non-stop (127 flights) - from ₹18,500
  □ 1 Stop (89 flights) - from ₹15,200
  □ 2+ Stops (31 flights) - from ₹12,800
Style: Checkbox with count and lowest price
```

#### Airlines Filter
```
Display: Checkbox list with airline logos
Format: [Logo] Air India (45) - from ₹16,200
Expand/Collapse: Show top 5, "Show more" link
```

#### Departure Time Filter
```
Visual: Segmented timeline
Segments: 
  - Morning (5AM-12PM) ☀️
  - Afternoon (12PM-6PM) 🌤️
  - Evening (6PM-9PM) 🌅
  - Night (9PM-5AM) 🌙
Multi-select enabled
```

#### Duration Filter
```
Type: Single-handle slider
Format: "Under 12h 30m"
Track visualization
```

### Flight Result Card

#### Card Container
```
Background: #0A2A66
Border-radius: 16px
Padding: 24px
Margin-bottom: 16px
Border: 1px solid rgba(25, 230, 255, 0.1)
Hover: 
  - Border: rgba(25, 230, 255, 0.3)
  - Transform: translateY(-2px)
  - Box-shadow: Stronger glow
```

#### Card Layout (Desktop)
```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  6E 2178        05:45 ─────────── 2h 30m ─────────── 08:15 │
│ IndiGo  Economy        DEL                 Non-stop          BOM  │
│                        Delhi                               Mumbai │
├──────────────────────────────────────────────────────────────────┤
│ 🧳 Cabin: 7kg | 💼 Check-in: 15kg    │    ₹12,450      [Select] │
│ ✅ Refundable                         │    per person             │
└──────────────────────────────────────────────────────────────────┘
```

#### Airline Logo & Info
```
Logo: 40px × 40px, rounded square
Airline Name: Inter Medium 14px, white
Flight Number: JetBrains Mono 13px, cyan
Class: Inter Regular 13px, muted
```

#### Route Timeline
```
Departure Time: JetBrains Mono Bold 28px, white
Airport Code: Poppins Bold 16px, cyan
City Name: Inter Regular 13px, muted
Duration: Inter Medium 13px, center, muted
Flight Path Line: Horizontal gradient line
Airplane Icon: Center of path, pointing right
Stops Indicator: Dots on path if applicable
```

#### Price Section
```
Price: JetBrains Mono Bold 32px, cyan
Glow effect on price
"/person" label below if multiple passengers
"Total: ₹24,900" for groups
```

#### Select Button
```
Background: Signature gradient
Text: "Select" or "View Details"
Size: 48px height
Padding: 24px horizontal
```

#### Flight Details Expandable
```
Trigger: "Flight Details" link
Content: 
  - Full route timeline with times
  - Aircraft type (Boeing 787-9)
  - Seat pitch, wifi, entertainment
  - Layover details if connecting
  - Fare rules summary
```

## 5.4 Booking Flow Pages

### Passenger Details Form

#### Form Card
```
Title: "Passenger 1 · Adult"
Subtitle: "As shown on passport/ID"
Background: Navy card
Fields per passenger:
  - Title (Mr/Mrs/Ms/Dr)
  - First Name
  - Last Name  
  - Date of Birth
  - Nationality
  - Passport Number (international)
  - Passport Expiry
  - Email (primary passenger only)
  - Phone (primary passenger only)
```

#### Input Fields
```
Style: Floating label
Height: 56px
Background: rgba(8, 27, 58, 0.8)
Border: 2px solid rgba(25, 230, 255, 0.2)
Focus: Cyan border, label moves up
Error: Red border, error message below
Success: Green checkmark
```

### Seat Selection

#### Aircraft Diagram
```
View: Top-down aircraft cross-section
Scale: Fills available width
Seats: 
  - Available: Cyan outline
  - Selected: Gradient fill
  - Occupied: Dark gray, disabled
  - Premium: Purple accent
  - Extra Legroom: Green accent
Rows: Numbered
Columns: A B C (aisle) D E F
```

#### Seat Legend
```
Items: 
  - ⬜ Available - Free
  - 🟦 Your Selection
  - ⬛ Occupied
  - 🟩 Extra Legroom - $25
  - 🟪 Premium - $45
  - 🟥 Exit Row - $30
```

### Add-ons Page
```
Sections:
  1. Baggage - Additional checked bags
  2. Meals - Pre-order meals
  3. Insurance - Travel protection
  4. Lounge - Airport lounge access
  5. Fast Track - Priority security
  6. WiFi - In-flight connectivity
```

#### Add-on Card
```
Layout: Icon | Title & Description | Price | Add Button
Background: Navy
Border: Dashed initially
Selected: Solid cyan border, checkmark
```

### Payment Page

#### Payment Methods
```
Options: 
  - Credit/Debit Card (Default)
  - PayPal (Recommended badge)
  - Apple Pay
  - Google Pay
  - Bank Transfer
  - Buy Now Pay Later (Klarna/Affirm)
```

#### Card Input
```
Style: Single-field card input (Stripe-style)
Components: Card number | Expiry | CVC
Card brand detection: Show Visa/MC/Amex logo
Secure badges: PCI-DSS, 256-bit encryption icons
```

#### Price Summary Sidebar
```
Sticky on desktop
Content:
  - Flight summary (collapsed)
  - Base fare
  - Taxes & fees
  - Selected add-ons
  - Promo code input
  - Total price (prominent)
  - Pay Now button
```

### Confirmation Page

#### Success State
```
Animation: Checkmark draws in, then scales
Background: Radial gradient from center
Confetti: Optional subtle particle animation
```

#### PNR Display
```
Code: JetBrains Mono Bold 56px
Style: Gradient text with glow
Background: Gradient card
Instructions: "Save this for check-in"
```

#### Actions
```
Primary: "Download E-Ticket" (PDF icon)
Secondary: "Email Confirmation"
Tertiary: "Add to Calendar"
```

---

# SECTION 6: ICONOGRAPHY SYSTEM

## 6.1 Icon Style Guidelines

```
Style: Outlined (2px stroke), rounded corners
Size System: 16px | 20px | 24px | 32px | 48px
Color: Inherits from parent (currentColor)
Stroke Width: 2px for most, 1.5px for small sizes
Corner Radius: Matches border-radius system
```

## 6.2 Essential Icons

### Navigation & Actions
```
- Search (magnifying glass)
- Menu (hamburger)
- Close (X)
- Back (arrow left)
- Forward (arrow right)
- More (three dots)
- Settings (gear)
- User (person outline)
- Logout (door with arrow)
```

### Flight Specific
```
- Airplane (for flight cards)
- Takeoff (airplane ascending)
- Landing (airplane descending)
- Swap (bidirectional arrows)
- Calendar (for dates)
- Clock (for times)
- Stopwatch (for duration)
- Route (connecting dots)
- Non-stop (direct line)
- Connecting (line with dots)
```

### Amenities
```
- Baggage (suitcase)
- Cabin Bag (backpack)
- Meal (utensils)
- WiFi (signal)
- Entertainment (screen)
- Power (plug)
- Legroom (seat with space)
- Lounge (couch)
- Fast Track (running person)
```

### Status & Feedback
```
- Check (success)
- Warning (triangle)
- Error (circle X)
- Info (circle i)
- Loading (spinner)
- Star (reviews)
- Heart (favorites)
- Share (arrow up from box)
```

### Payment
```
- Credit Card
- PayPal logo
- Apple Pay logo
- Google Pay logo
- Lock (security)
- Shield (protection)
```

## 6.3 Airline Logos

### Display Requirements
```
Size: 32px × 32px (small) | 48px × 48px (medium) | 64px × 64px (large)
Shape: Rounded rectangle (8px radius)
Background: White or transparent
Fallback: First letter of airline name in gradient circle
```

### Major Airlines to Include
```
International:
- Emirates, Qatar Airways, Singapore Airlines
- British Airways, Lufthansa, Air France, KLM
- United Airlines, American Airlines, Delta
- Cathay Pacific, Japan Airlines, ANA
- Turkish Airlines, Etihad Airways

Regional:
- Air India, IndiGo, Vistara, SpiceJet, Akasa Air
- (Add more based on routes)
```

---

# SECTION 7: ANIMATION & MICRO-INTERACTIONS

## 7.1 Transition Timing

```css
/* Quick interactions - buttons, toggles */
--timing-fast: 150ms ease-out;

/* Standard transitions - cards, hovers */
--timing-normal: 250ms ease-out;

/* Smooth movements - modals, expansion */
--timing-slow: 400ms cubic-bezier(0.4, 0, 0.2, 1);

/* Bouncy effect - success states */
--timing-bounce: 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

## 7.2 Hover Effects

### Card Hover
```css
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
  border-color: rgba(25, 230, 255, 0.3);
}
```

### Button Hover
```css
.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(25, 230, 255, 0.4);
}
```

### Link Hover
```css
.link:hover {
  color: #19E6FF;
  text-decoration-color: currentColor;
}
```

## 7.3 Loading States

### Skeleton Loaders
```
Color: Animated gradient from #0A2A66 to #1A3A76 and back
Shape: Match exact component dimensions
Animation: Shimmer effect moving left to right
Duration: 1.5s infinite
```

### Spinner
```
Size: 24px default
Color: Gradient (animated rotate)
Speed: 0.8s per revolution
```

### Progress Bar
```
Track: Muted background
Fill: Gradient
Animation: Smooth width transition
Indeterminate: Moving gradient pulse
```

## 7.4 State Change Animations

### Checkbox/Toggle
```
Duration: 200ms
Effect: Scale + color transition
Checkmark: Draw-in animation (SVG stroke-dashoffset)
```

### Dropdown Open
```
Duration: 250ms
Effect: Scale Y from 0.95 + fade in
Origin: Top center
```

### Modal Open
```
Overlay: Fade in 200ms
Modal: Scale from 0.95 + fade in 300ms
Backdrop-filter: Blur animates from 0 to 10px
```

### Tab Switch
```
Content: Cross-fade 200ms
Indicator: Slide to new position 250ms
```

## 7.5 Celebratory Animations

### Booking Success
```
1. Checkmark circle draws in (500ms)
2. Circle scales up with bounce (300ms)
3. Confetti particles (optional, 2s)
4. Content fades in sequentially (staggered 100ms)
```

### Price Alert
```
Effect: Gentle pulse glow
Duration: 2s
Repeat: 3 times then stop
```

---

# SECTION 8: RESPONSIVE DESIGN SPECIFICATIONS

## 8.1 Breakpoints

```scss
$breakpoint-mobile-xs: 320px;   // Small phones
$breakpoint-mobile: 375px;       // Standard phones
$breakpoint-mobile-lg: 425px;    // Large phones
$breakpoint-tablet: 768px;       // Tablets portrait
$breakpoint-tablet-lg: 1024px;   // Tablets landscape
$breakpoint-desktop: 1280px;     // Desktop
$breakpoint-desktop-lg: 1440px;  // Large desktop
$breakpoint-wide: 1920px;        // Wide screens
```

## 8.2 Mobile-First Approach

### Touch Targets
```
Minimum size: 44px × 44px (Apple HIG)
Recommended: 48px × 48px
Spacing between: 8px minimum
```

### Mobile Navigation
```
Type: Bottom tab bar (primary actions) + Hamburger menu (secondary)
Tabs: Search | Trips | Alerts | Account
Height: 60px + safe area
Active indicator: Icon fill + label highlight
```

### Mobile Search
```
Display: Full-screen modal when activated
Field stacking: Vertical
Date picker: Full-screen calendar
Keyboard: Smart input types (email, tel, date)
```

### Mobile Results
```
Card layout: Full-width, stacked
Filters: Fixed bottom button → full-screen overlay
Sort: Dropdown in sticky header
Infinite scroll with "Load more" fallback
```

## 8.3 Tablet Adaptations

```
Navigation: Full header (no hamburger)
Search widget: Horizontal but more compact
Results: Cards stretch to fill, 2-column if space
Sidebar filters: Collapsible accordion at top
```

## 8.4 Desktop Enhancements

```
Hover effects: Full implementation
Tooltips: On hover for additional info
Keyboard navigation: Full support with visible focus states
Multi-column layouts: Where beneficial
Fixed sidebars: For summary/navigation
```

---

# SECTION 9: ACCESSIBILITY REQUIREMENTS

## 9.1 WCAG 2.1 AA Compliance

### Color Contrast
```
Normal text: Minimum 4.5:1
Large text (18px+ or 14px bold): Minimum 3:1
UI components: Minimum 3:1
```

### Contrast Verification
```
#EAF6FF on #081B3A = 13.2:1 ✓
#8FAED6 on #081B3A = 5.8:1 ✓
#19E6FF on #081B3A = 10.1:1 ✓
#081B3A on gradient = Verify per use case
```

## 9.2 Keyboard Navigation

```
Tab order: Logical, follows visual order
Focus indicators: 2px offset outline in cyan
Skip links: "Skip to main content" at top
Escape key: Close modals, dropdowns, overlays
Arrow keys: Navigate within components
Enter/Space: Activate buttons, links
```

## 9.3 Screen Reader Support

### Semantic HTML
```html
<header> - Main navigation
<main> - Primary content
<nav> - Navigation regions
<aside> - Sidebar content
<footer> - Page footer
<article> - Flight cards
<section> - Content sections
```

### ARIA Labels
```html
<button aria-label="Search for flights">
<input aria-describedby="email-hint">
<div role="alert"> for dynamic messages
<nav aria-label="Main navigation">
<region aria-label="Flight results">
```

### Live Regions
```html
<!-- For dynamic updates -->
<div aria-live="polite">247 flights found</div>
<div aria-live="assertive">Payment failed. Please try again.</div>
```

## 9.4 Motion Preferences

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

# SECTION 10: DARK MODE & LIGHT MODE

## 10.1 Default: Dark Mode (Primary)

The design system is built dark-mode first, utilizing the deep navy background as the base experience. This provides:
- Reduced eye strain for extended booking sessions
- Premium, sophisticated appearance
- Better contrast for highlighted elements
- Modern, tech-forward impression

## 10.2 Light Mode (Optional Toggle)

### Light Mode Palette
```
Background Primary: #F5F9FF (soft blue-white)
Background Secondary: #FFFFFF
Card Background: #FFFFFF
Text Primary: #0A2A66 (navy)
Text Secondary: #5A6B8A
Accent Primary: #1FA2FF (slightly darker cyan)
Accent Secondary: #6A4CFF
Border: rgba(10, 42, 102, 0.1)
```

### Light Mode Adjustments
```
- Shadows become visible (not just glows)
- Gradient CTAs maintain same colors
- Cards get subtle borders
- Icons use darker fills
- Success/Error colors slightly adjusted for contrast
```

### Toggle Implementation
```
Location: Header settings or footer
Icon: Sun/Moon toggle
Persistence: localStorage
Default: Dark (user override remembered)
Transition: 300ms smooth color transition
```

---

# SECTION 11: PAGE-BY-PAGE SPECIFICATIONS

## 11.1 Homepage

### Hero Section
```
Height: 100vh - header height (minimum 600px)
Background: 
  - Base: Deep navy gradient
  - Overlay: Subtle grid pattern
  - Accent: Radial glow (cyan) behind search widget
  - Optional: Abstract flight path curves
Content:
  - Headline: "Discover Your Next Adventure" or "Fly Smarter, Book Better"
  - Subheadline: "Compare prices from 900+ airlines worldwide"
  - Search Widget: Prominent, centered
```

### Trust Indicators
```
Section below hero
Content:
  - Stats: "10M+ Travelers" | "900+ Airlines" | "150+ Countries"
  - Partner logos: Major airlines, payment methods
  - Security badges: SSL, PCI-DSS, IATA
```

### Popular Routes
```
Cards showing:
  - Route: DEL → LHR
  - Image: Destination photo
  - Price: "From $450"
  - Airlines: Logo cluster
Carousel on mobile, grid on desktop
```

### Why Choose Us
```
Feature cards:
  - Best Price Guarantee
  - Free Cancellation (on select fares)
  - 24/7 Customer Support
  - No Hidden Fees
  - Secure Payments
  - Real-time Updates
```

### Destination Inspiration
```
Grid of destination cards:
  - High-quality imagery
  - Destination name
  - Starting price
  - Trip type tags
```

### Footer
```
Columns:
  - Company: About, Careers, Press, Partners
  - Help: Contact, FAQ, Manage Booking, Refunds
  - Explore: Destinations, Airlines, Airports, Travel Tips
  - Legal: Terms, Privacy, Cookies, Accessibility
Bottom bar:
  - Copyright
  - Currency/Language selectors
  - Social links
  - Payment method icons
```

## 11.2 Search Results Page

### Header Modifications
```
- Compact search bar replaces hero
- Editable search parameters
- One-click modify
```

### Results Layout
```
Left: Filter sidebar (collapsible on mobile)
Right: 
  - Results header (count, sort)
  - Flight cards (scrollable list)
  - Load more / pagination
```

### No Results State
```
Illustration: Empty search concept
Message: "No flights found for this route"
Suggestions:
  - Try different dates
  - Include nearby airports
  - Check spelling
Call to action: Modify search
```

## 11.3 Flight Details Page

### Flight Summary
```
Expanded card with full timeline:
- Departure: Full date, time, airport, terminal
- Flight: Airline, number, aircraft type
- Duration: Hours and minutes
- Arrival: Full details
- For connections: Each leg detailed
```

### Fare Options
```
Comparison table:
| Feature        | Basic | Standard | Premium |
|----------------|-------|----------|---------|
| Price          | $320  | $380     | $450    |
| Baggage        | 0kg   | 23kg     | 2×23kg  |
| Seat Selection | ❌    | ✅       | ✅ Premium |
| Flexibility    | ❌    | ✅       | ✅ Full   |
| Meals          | ❌    | ❌       | ✅       |
```

### Baggage Information
```
Visual diagram of luggage sizes
Clear weight limits
Add-on pricing
```

## 11.4 Booking Flow

### Step Indicator
```
Steps: Details → Extras → Payment → Confirmation
Style: Numbered circles connected by line
Active: Gradient, scaled up
Completed: Checkmark, cyan
Upcoming: Muted, outline
```

### Progress Persistence
```
Auto-save progress
Resume booking link sent to email
Session timeout warning
```

## 11.5 Account Pages

### Login / Register
```
Style: Centered card on dark background
Social login: Google, Apple, Facebook
Divider: "or continue with email"
Form: Email + Password
Toggle: Login / Register
Forgot password link
```

### Dashboard
```
Sections:
  - Upcoming trips
  - Past trips
  - Saved travelers
  - Payment methods
  - Preferences
  - Price alerts
```

### Trip Management
```
Features:
  - View itinerary
  - Download tickets
  - Online check-in link
  - Add to calendar
  - Manage booking (changes, cancellation)
  - Contact airline
```

## 11.6 Error Pages

### 404 Not Found
```
Illustration: Lost traveler or cloud concept
Headline: "This page took off without us"
Message: "The page you're looking for doesn't exist"
Actions: Go Home, Search Flights
```

### 500 Server Error
```
Illustration: Technical difficulty
Headline: "Experiencing turbulence"
Message: "We're working to fix this. Please try again."
Actions: Retry, Contact Support
```

### Maintenance
```
Illustration: Airplane being serviced
Headline: "Scheduled maintenance"
Message: "We'll be back shortly"
Expected return time
Email signup for notification
```

---

# SECTION 12: INTERNATIONALIZATION (i18n)

## 12.1 Supported Languages

### Tier 1 (Full Support)
```
- English (en-US, en-GB)
- Spanish (es)
- French (fr)
- German (de)
- Arabic (ar) - RTL
- Chinese Simplified (zh-CN)
- Japanese (ja)
```

### Tier 2 (Core Features)
```
- Portuguese (pt)
- Italian (it)
- Dutch (nl)
- Korean (ko)
- Russian (ru)
- Hindi (hi)
```

## 12.2 RTL Support (Arabic, Hebrew)

```css
[dir="rtl"] {
  /* Flip layouts */
  /* Mirror icons (arrows, etc.) */
  /* Adjust text alignment */
  /* Swap margin/padding directions */
}
```

## 12.3 Currency Handling

### Display Format
```
USD: $1,234.56
EUR: €1.234,56
GBP: £1,234.56
JPY: ¥123,456
INR: ₹1,23,456
AED: د.إ 1,234.56
```

### Currency Selector
```
Popular: USD, EUR, GBP, INR, AED, AUD
All: Full list with search
Flag icons for visual identification
Real-time conversion rates
```

## 12.4 Date Formats

```
US: MM/DD/YYYY (Jan 15, 2025)
EU: DD/MM/YYYY (15 Jan 2025)
ISO: YYYY-MM-DD (2025-01-15)
```

## 12.5 Number Formats

```
US/UK: 1,234.56
EU: 1.234,56
India: 1,23,456.78
```

---

# SECTION 13: PERFORMANCE OPTIMIZATION

## 13.1 Image Optimization

```
Formats: WebP with JPEG fallback
Lazy loading: All below-fold images
Responsive: srcset for different sizes
Placeholders: Blurred low-res or solid color
Max sizes:
  - Hero: 1920px width
  - Cards: 400px width
  - Thumbnails: 100px width
```

## 13.2 Font Loading

```
Strategy: font-display: swap
Subset: Latin + extended for primary languages
Preload: Critical fonts in <head>
Variable fonts where applicable
```

## 13.3 Perceived Performance

```
- Skeleton loaders for all dynamic content
- Optimistic UI updates
- Instant feedback on interactions
- Progressive loading of results
- Search results within 3 seconds
```

---

# SECTION 14: ANALYTICS & TRACKING

## 14.1 Key Events to Track

### User Journey
```
- Search initiated
- Search completed (with params)
- Filter applied
- Sort changed
- Flight selected
- Details viewed
- Add-on selected
- Booking started
- Payment initiated
- Booking completed
- Booking failed (with reason)
```

### Engagement
```
- Time on page
- Scroll depth
- Click heatmaps
- Session duration
- Bounce rate
- Return visits
```

---

# SECTION 15: DESIGN DELIVERABLES

## 15.1 Figma/Design File Structure

```
📁 Bhurar Travel Design System
├── 📄 Cover
├── 📁 Foundations
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   ├── Icons
│   └── Shadows
├── 📁 Components
│   ├── Buttons
│   ├── Inputs
│   ├── Cards
│   ├── Navigation
│   ├── Modals
│   └── [All components]
├── 📁 Pages - Desktop
│   ├── Home
│   ├── Search Results
│   ├── Booking Flow
│   └── Account
├── 📁 Pages - Mobile
│   ├── Home
│   ├── Search Results
│   ├── Booking Flow
│   └── Account
├── 📁 Prototypes
│   ├── Search Flow
│   ├── Booking Flow
│   └── Account Flow
└── 📁 Assets
    ├── Logos
    ├── Illustrations
    └── Photography
```

## 15.2 Export Specifications

### Icons
```
Format: SVG (optimized)
Sizes: 16px, 24px, 32px
Color: currentColor for theming
```

### Images
```
Format: WebP + fallback JPEG
Retina: @2x versions
Compression: 80% quality
```

### Logos
```
Formats: SVG, PNG (transparent)
Variations: Full, icon only, monochrome
Safe area defined
```

---

# FINAL NOTES

## Design Philosophy Summary

1. **Professional Yet Approachable**: Premium feel without being cold
2. **Trust Through Design**: Every element builds confidence
3. **Global Mindset**: Designed for international users
4. **Performance Aware**: Fast, responsive, optimized
5. **Accessible by Default**: Inclusive design for all users
6. **Future Ready**: Scalable design system

## Quality Checklist

- [ ] All states designed (default, hover, active, focus, disabled, error, success)
- [ ] Responsive breakpoints covered
- [ ] Dark mode complete
- [ ] Accessibility audit passed
- [ ] Animations defined
- [ ] Edge cases considered
- [ ] Empty states designed
- [ ] Loading states designed
- [ ] Error states designed
- [ ] RTL layout verified

---

**Design Version**: 2.0  
**Last Updated**: February 2026  
**Brand**: Bhurar Travel  
**Platform**: Web (Desktop, Tablet, Mobile)

---

*This specification provides complete guidance for creating a world-class international flight booking platform. Every design decision should reinforce trust, professionalism, and the premium positioning of Bhurar Travel in the competitive travel-tech market.*
