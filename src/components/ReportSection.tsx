import { motion } from "framer-motion";

interface SectionProps {
  no: number;
  title: string;
  colorClass: string;
  children: React.ReactNode;
  clientName?: string;
  isMarriage?: boolean;
}

import premiumLogo from "@/assets/ank-darppan-logo-premium.png.asset.json";
import hanumanIdol from "@/assets/hanuman-ji-idol.png.asset.json";

export function Section({ no, title, colorClass, children, clientName, isMarriage }: SectionProps) {
  const primaryColor = isMarriage ? "text-[hsl(var(--rose-gold))]" : "text-amber-700";
  const primaryBg = isMarriage ? "bg-[hsl(var(--rose-gold))]" : "bg-primary";
  const primaryBorder = isMarriage ? "border-[hsl(var(--rose-gold))/20]" : "border-primary/20";
  const gradientFrom = isMarriage ? "from-[hsl(var(--rose-gold))/10]" : "from-primary/10";
  const gradientVia = isMarriage ? "via-[hsl(var(--rose-gold))/5]" : "via-primary/5";
  
  return (
    <div data-pdf-section="section" className={`report-page relative mb-6 print:mb-0 print:bg-white print:text-gray-900 print:shadow-none bg-card/30 backdrop-blur-sm border ${isMarriage ? 'border-[hsl(var(--rose-gold))/30]' : 'border-border/50'} rounded-2xl overflow-hidden`} style={{ pageBreakBefore: "always" }}>
      {/* Premium Header Decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none grayscale brightness-50 contrast-150">
        <img src={hanumanIdol.url} alt="" className="w-full h-full object-contain" />
      </div>

      {/* Print header - client name left, logo right */}
      <div className={`hidden print:flex items-center justify-between border-b ${primaryBorder} pb-2 mb-6 px-2`}>
        <span className="font-cinzel text-[9pt] text-muted-foreground tracking-wider uppercase">{clientName || "Client Report"}</span>
        <div className="flex items-center gap-2">
          <img src={premiumLogo.url} alt="Ank Darppan" className="h-8 w-auto" />
        </div>
      </div>

      {/* Section title bar */}
      <div className={`flex items-center gap-3 px-6 py-5 border-b border-border/30 bg-gradient-to-r ${gradientFrom} ${gradientVia} to-transparent`}>
        <div className={`w-10 h-10 rounded-full ${primaryBg} text-primary-foreground flex items-center justify-center text-sm font-bold font-cinzel shrink-0 shadow-lg ${isMarriage ? 'shadow-[hsl(var(--rose-gold))/20]' : 'shadow-primary/20'}`}>
          {no}
        </div>
        <div className="flex flex-col">
          <span className={`font-cinzel font-bold text-base tracking-[0.2em] ${primaryColor} uppercase`}>
            {title}
          </span>
          <div className={`h-0.5 w-12 ${isMarriage ? 'bg-[hsl(var(--rose-gold))/40]' : 'bg-primary/40'} mt-1 rounded-full`} />
        </div>
      </div>

      {/* Content area */}
      <div className="px-6 py-8 print:px-4 print:text-[10pt] leading-relaxed relative z-10">
        {children}
      </div>

      {/* Footer Branding */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-border/30 bg-muted/20 print:absolute print:bottom-8 print:left-8 print:right-8 print:bg-transparent">
        <div className="flex items-center gap-2">
          <img src={premiumLogo.url} alt="Logo" className="w-6 h-6 rounded-full" />
          <span className={`font-cinzel text-[10px] ${primaryColor} font-black tracking-widest uppercase`}>Ank Darppan</span>
        </div>
        <span className="font-cinzel text-[10px] text-muted-foreground font-semibold tracking-[0.3em] uppercase">Aapke Ank</span>
        <span className={`font-cinzel text-[10px] ${isMarriage ? 'text-[hsl(var(--rose-gold))/60]' : 'text-primary/60'} tracking-widest uppercase`}>Page {no + 1}</span>
      </div>
    </div>
  );
}

export function Bar({ pct, colorClass }: { pct: number; colorClass: string }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden print:bg-gray-200">
        <motion.div
          className={`h-full rounded-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <span className="font-black w-10 text-right text-amber-700 font-cinzel print:text-gray-900">{pct}%</span>
    </div>
  );
}

export function InfoRow({ label, val }: { label: string; val: string | number }) {
  return (
    <div className="flex items-start border-b border-border/30 py-2 last:border-0 text-sm print:border-gray-200">
      <span className="text-muted-foreground flex-1 print:text-gray-600">{label}</span>
      <span className="font-black text-amber-700 font-cinzel print:text-gray-900">{val}</span>
    </div>
  );
}

export function Bullet({ items, color = "text-primary" }: { items: string[]; color?: string }) {
  return (
    <ul className="space-y-1.5">
      {items.map((t, i) => (
        <li key={i} className="text-sm text-muted-foreground flex gap-2 print:text-gray-700">
          <span className={`${color} shrink-0 print:text-gray-500`}>✦</span>{t}
        </li>
      ))}
    </ul>
  );
}
