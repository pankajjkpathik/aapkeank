# Marriage Compatibility Flagship Upgrade Plan

Upgrade the "Marriage Compatibility Report" into a premium flagship deliverable (sold at ₹2,100–3,100). The report will feature a Rose-Gold/Ivory aesthetic, deeper multi-dimensional analysis, and a "No Doom" constructive tone.

## User Experience Changes
- **Keepsake Cover**: A new editorial-style cover with a central rose-gold emblem, partner photos (placeholder/upload), and a personalized title ("The Union of X & Y").
- **6-Dimensional Compatibility**: A radar/bar chart breakdown of Emotional, Mental, Physical, Financial, Communication, and Spiritual alignment.
- **Deep Compatibility Analysis**: Refined presentation of Moolank, Bhagyank, Elements, and Kua groups with rose-gold accents.
- **Harmony Prescriptions**: Personalized Rudraksha, Gemstone, and Vastu advice tailored to the couple's specific planetary conflict/synergy.
- **Final Blessing**: A "Soulmate Verdict" page with a constructive "No Doom" summary and a closing blessing.

## Technical Implementation
- **Dimension Logic**: Utilize `src/lib/marriageRemedies.ts` to calculate 6-dimensional scores based on existing numerology data (Moolank friendship, element compatibility, Kua match, etc.).
- **Redesigned UI**:
    - Update `src/pages/MarriageCompatibility.tsx` with the new premium sections.
    - Add floral/union motifs and rose-gold styling (HSL `#B76E79`).
    - Standardize page breaks for A4 PDF export using `.report-page` and `safeCut` logic.
- **Enhanced PDF**:
    - Update `src/lib/pdfExport.ts` to support rose-gold thematic overrides for headers, footers, and hairlines.
    - Ensure logos and watermarks are high-resolution for printing.
- **Design Tokens**: Integrate rose-gold semantic tokens into `index.css` and `src/components/ReportSection.tsx`.

## Design Details
- **Fonts**: Playfair Display (headings), Inter (body).
- **Colors**: Ivory (`#FBF8F1`), Rose-Gold (`#B76E79`), Deep Charcoal (`#1A1508`).
- **Motifs**: Mandalas, floral hairlines, and union symbols.
- **Tone**: Always supportive and actionable, framing challenges as growth opportunities.
