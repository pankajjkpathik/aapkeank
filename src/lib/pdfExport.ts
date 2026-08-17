import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const A4_W = 210;
const A4_H = 297;
const MARGIN = 12;
const CONTENT_W = A4_W - MARGIN * 2;
const HEADER_H = 8;
const FOOTER_H = 8;
const USABLE_H = A4_H - MARGIN * 2 - HEADER_H - FOOTER_H;

function drawHeader(pdf: jsPDF, clientName: string, dob: string, isMarriage: boolean = false) {
  const y = MARGIN;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(184, 134, 11); // Gold-deep color
  pdf.text(clientName.toUpperCase(), MARGIN, y + 4);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(139, 130, 101); // Muted color
  pdf.text(`DOB ${dob}`, A4_W - MARGIN, y + 4, { align: "right" });
  
  // Use rose color for marriage report hairline if specified
  if (isMarriage) {
    pdf.setDrawColor(183, 110, 121); // --rose color
  } else {
    pdf.setDrawColor(232, 223, 201); // --line color
  }
  
  pdf.setLineWidth(0.2);
  pdf.line(MARGIN, y + 6, A4_W - MARGIN, y + 6);
}

function drawFooter(pdf: jsPDF, pageNum: number, isMarriage: boolean = false) {
  const y = A4_H - MARGIN + 4;
  
  if (isMarriage) {
    pdf.setDrawColor(183, 110, 121); // --rose color
  } else {
    pdf.setDrawColor(232, 223, 201); // --line color
  }
  
  pdf.setLineWidth(0.2);
  pdf.line(MARGIN, y - 6, A4_W - MARGIN, y - 6);
  
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(184, 134, 11); // Gold-deep
  pdf.text("ANK DARPPAN", MARGIN, y - 2);
  
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(160, 154, 133); // --tagline color
  pdf.text("AAPKE ANK", A4_W / 2, y - 2, { align: "center" });
  
  pdf.setTextColor(160, 154, 133);
  pdf.text(`Page ${pageNum}`, A4_W - MARGIN, y - 2, { align: "right" });
}

export async function exportReportPDF(
  reportElement: HTMLElement,
  clientName: string,
  dob: string,
  onProgress?: (pct: number) => void
) {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  // Find all sections marked with data-pdf-section
  const sections = Array.from(
    reportElement.querySelectorAll("[data-pdf-section]")
  ) as HTMLElement[];

  if (sections.length === 0) return;

  const isMarriage = sections.some(s => s.getAttribute("data-pdf-section") === "cover" && s.textContent?.toLowerCase().includes("marriage"));
  const isLoshu = sections.some(s => s.getAttribute("data-pdf-section") === "cover" && s.textContent?.toLowerCase().includes("loshu"));

  let pageNum = 1;

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const isCover = section.getAttribute("data-pdf-section") === "cover";

    if (i > 0) {
      pdf.addPage();
      pageNum++;
    }

    // Temporarily force styles for capture
    const origBg = section.style.background;
    const origColor = section.style.color;
    // We keep the ivory background for the premium feel
    section.style.background = "#FBF8F1";
    section.style.color = "#1A1508";
    section.classList.add("pdf-capture-mode");

    const canvas = await html2canvas(section, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#FBF8F1",
      logging: false,
      width: section.scrollWidth,
      height: section.scrollHeight,
    });

    // Restore styles
    section.style.background = origBg;
    section.style.color = origColor;
    section.classList.remove("pdf-capture-mode");

    const imgData = canvas.toDataURL("image/jpeg", 0.92);
    const imgW = canvas.width;
    const imgH = canvas.height;
    const scale = CONTENT_W / imgW;
    const renderedH = imgH * scale;

    if (isCover) {
      // Cover page: full page, no header/footer, centered
      const coverScale = Math.min(CONTENT_W / imgW, (A4_H - MARGIN * 2) / imgH);
      const coverW = imgW * coverScale;
      const coverH = imgH * coverScale;
      const cx = (A4_W - coverW) / 2;
      const cy = (A4_H - coverH) / 2;
      pdf.addImage(imgData, "JPEG", cx, cy, coverW, coverH);
    } else {
      // Regular page with header + footer
      drawHeader(pdf, clientName, dob, isMarriage);
      drawFooter(pdf, pageNum, isMarriage);

      const contentY = MARGIN + HEADER_H;

      if (renderedH <= USABLE_H) {
        // Fits on one page
        pdf.addImage(imgData, "JPEG", MARGIN, contentY, CONTENT_W, renderedH);
      } else {
        // Multi-page section: tile across pages
        const srcPageH = USABLE_H / scale; // height in source pixels per page

        // Collect card boundaries (in source pixels) so slices never cut a card
        const sectionTop = section.getBoundingClientRect().top;
        const pxScale = canvas.width / section.scrollWidth;
        const blocks = Array.from(
          section.querySelectorAll(".mreport-card, .mreport-banner, .mreport-statchip, .pdf-keep-together")
        ).map((el) => {
          const r = (el as HTMLElement).getBoundingClientRect();
          return { top: (r.top - sectionTop) * pxScale, bottom: (r.bottom - sectionTop) * pxScale };
        });

        // Given a proposed cut, pull it up to the top of any block it would split
        const safeCut = (cut: number, from: number) => {
          let best = cut;
          for (const b of blocks) {
            if (b.top < cut && b.bottom > cut && b.top > from + 20) {
              best = Math.min(best, b.top);
            }
          }
          return best;
        };

        let srcY = 0;
        let firstSlice = true;

        while (srcY < imgH) {
          if (!firstSlice) {
            pdf.addPage();
            pageNum++;
            drawHeader(pdf, clientName, dob, isMarriage);
            drawFooter(pdf, pageNum, isMarriage);
          }

          let sliceH = Math.min(srcPageH, imgH - srcY);
          if (srcY + sliceH < imgH) {
            sliceH = Math.max(safeCut(srcY + sliceH, srcY) - srcY, srcPageH * 0.25);
          }
          const sliceCanvas = document.createElement("canvas");
          sliceCanvas.width = imgW;
          sliceCanvas.height = sliceH;
          const ctx = sliceCanvas.getContext("2d")!;
          ctx.drawImage(canvas, 0, srcY, imgW, sliceH, 0, 0, imgW, sliceH);

          const sliceData = sliceCanvas.toDataURL("image/jpeg", 0.92);
          const sliceRenderedH = sliceH * scale;
          pdf.addImage(sliceData, "JPEG", MARGIN, contentY, CONTENT_W, sliceRenderedH);

          srcY += sliceH;
          firstSlice = false;
        }
      }
    }

    onProgress?.(Math.round(((i + 1) / sections.length) * 100));
  }

  let suffix = "_Mobile_Compatibility_Report.pdf";
  if (isMarriage) suffix = "_Marriage_Compatibility_Report.pdf";
  else if (isLoshu) suffix = "_Loshu_Grid_Report.pdf";

  const filename = clientName.replace(/\s+/g, "_") + suffix;
  pdf.save(filename);
}