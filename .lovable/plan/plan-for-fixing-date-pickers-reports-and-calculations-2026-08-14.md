# Plan for Fixing Date Pickers, Reports, and Calculations

## Corrections and Updates

### 1. Date Picker Standardization
- Update all report pages (`Index.tsx`, `MobileCompatibility.tsx`, `MarriageCompatibility.tsx`, `NameCompatibility.tsx`, `LalKitab.tsx`, `CrystalGem.tsx`) to use a standard `Popover` with `Calendar` component from the UI library.
- Ensure the input displays the date in `DD/MM/YYYY` format and allows selection from a calendar.
- Synchronize all forms to use this consistent, user-friendly pattern.

### 2. Report Design and Signature Trends
- Revert recent layout changes that removed important information or altered the "premium" feel.
- Ensure all 33 sections of the Lo Shu report are displayed fully without accordions as requested previously.
- Refine the "Suggestive Signature Trends" logic in `lib/numerology.ts` and ensure it is properly integrated based on Moolank and Bhagyank.
- Re-apply the "Hanuman Ji" branding and Ank Darppan logo in a way that feels integrated and premium, using light themes with gold/amber accents.

### 3. Mobile Number Compatibility Fixes
- Fix the 404 error by ensuring all routes in `App.tsx` and links in `Home.tsx` point correctly to `/mobile-compatibility`.
- Update the mobile report logic and suggestions based on the provided PDF reference (`Mobile_Numerology_Notes_1.pdf`).
- Implement the "Last 4 Numbers" calculator integration and the suggestion engine for the last six digits.

### 4. Moolank and Bhagyank Calculation Fix
- Review and correct the `calcMoolank` and `calcBhagyank` functions in `lib/numerology.ts`.
- Ensure `calcMoolank` correctly handles the date of birth (taking only the day).
- Ensure `calcBhagyank` correctly sums the entire date (DD+MM+YYYY) and reduces it to a single digit (1-9).

### 5. Premium Visuals
- Restore the premium feel using high-quality background images, gold borders, and the Hanuman Ji idol correctly as requested.

## Technical Details
- Use `date-fns` for date formatting (`dd/MM/yyyy`).
- Use shadcn/ui `Calendar` and `Popover` for the date pickers.
- Verify all routes in `App.tsx`.
- Audit `lib/numerology.ts` for calculation logic.
