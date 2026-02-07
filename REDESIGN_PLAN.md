# 🎨 BHURAR TRAVEL - UI/UX Redesign Plan (Light Mode & Logo-Driven)

This plan outlines the steps to overhaul the UI/UX based on the new `UI-UX-DESIGN-PROMPT.md` and the `logo_with_png.png` asset.

## 🎯 key Design Directives
1.  **Theme:** Clean, Modern, White-Background (Light Mode First).
2.  **Branding:** Colors & Accents derived strictly from `logo_with_png.png`.
3.  **Visuals:** "Uniqueness" via custom flight path curves/abstract shapes (from logo geometry).
4.  **Components:** Professional flight-tech look (like Skyscanner/Google Flights but branded).

## 🛠️ Step-by-Step Execution Plan

### Phase 1: Foundation (CSS Variables)
- [ ] **Analyze Logo:** Extract Primary Brand Color (HEX) and Secondary/Accent Color (HEX).
- [ ] **Update `globals.css`:**
    - Set `--color-bg-primary` to `#FFFFFF`.
    - Set `--color-bg-secondary` to `#F5F7FA` (Light Grey).
    - Set `--color-primary` to the extracted Logo Color.
    - Set `--color-text-primary` to `#1A202C` (Dark Grey).
    - Update Shadows to be soft/subtle (no heavy glows).

### Phase 2: Core Components
- [ ] **Header (`Header.tsx` / `Header.module.css`):**
    - Make background White (or Glass/Blur).
    - Ensure Logo (`logo_with_png.png`) is sized correctly.
    - Change navigation links to Dark Grey with Brand Color hover.
- [ ] **Search Widget (`SearchWidget.tsx`):**
    - Change background to White/Glass with subtle border.
    - Use Brand Color for the "Search" button (Gradient optional if logo supports it).
    - Update Input fields to look clean (light grey borders).

### Phase 3: Homepage Redesign
- [ ] **Hero Section:**
    - Replace dark gradient with a High-Quality Scenic Image or Light Gradient.
    - Ensure text is legible (Dark on Light, or White on Image with overlay).
- [ ] **Flight Cards:**
    - White background, soft shadow (elevation).
    - Clear typography (Poppins for headings, Inter for body).
    - prominent Price display in Brand Color.

### Phase 4: Refinement
- [ ] **Accessibility:** Check contrast ratios with new colors.
- [ ] **Mobile Responsiveness:** Ensure white-theme looks good on small screens.
- [ ] **Micro-interactions:** Add subtle hover lifts to cards.

---

## 🚀 Immediate Next Actions
1.  **Extract Colors:** Open `public/images/logo_with_png.png` in a color picker tool to get the HEX codes.
2.  **Update `globals.css`** with these exact HEX codes.
3.  **Refactor Components** one by one to match the "Light Mode" spec.
