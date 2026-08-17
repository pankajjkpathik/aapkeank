# Upgrade Marriage Compatibility Report to Premium Flagship

Upgrade the Marriage Compatibility Report into a premium flagship deliverable with a rose-gold design, multi-dimensional analysis, and giftable keepsake quality.

## User Review Required

> [!IMPORTANT]
> The marriage dimensions and remedies are based on Vedic numerology principles. Please review the mapping in `src/lib/marriageRemedies.ts` once implemented.

## Proposed Changes

### Logic & Data
- Create `src/lib/marriageRemedies.ts`:
    - Implement `calculateDimensions` function to map numerology relationship data to 6 core dimensions: Emotional, Mental, Physical/Passion, Financial, Communication, Spiritual.
    - Define `MARRIAGE_REMEDIES` config with planet-based harmony prescriptions (Rudraksha, Gemstone, Mantra, Practice).

### FrontendRedesign
- Overhaul `src/pages/MarriageCompatibility.tsx`:
    - **Design System**: Apply the flagship style (ivory bg, gold/rose accents, Playfair Display/Inter fonts).
    - **Cover Page**: Create a keepsake hero with interlocking rings, rose-gold score ring, and "A Harmonious & Supportive Match" verdict.
    - **Analysis Sections**:
        - Multi-dimension breakdown (6 elegant bars for Emotional, Mental, etc.).
        - Refined Partner Profiles.
        - Number Compatibility Matrix.
        - "Remedies to Strengthen Your Bond" with product CTA cards.
        - "Final Verdict & Blessing" with positive framing.
        - Referral and "What's Next" cross-sell pages.

### PDF Export
- Update `src/lib/pdfExport.ts`:
    - Support rose-gold branding in PDF headers/footers for marriage reports.
    - Ensure clean page breaks for the new multi-page flagship layout.

## Technical Details
- Use `--rose: #B76E79` and a gold-to-rose gradient for union elements.
- Implement radar-like dimension breakdown using Tailwind and Framer Motion.
- Ensure "No Doom" tone in all conditional text mappings.
