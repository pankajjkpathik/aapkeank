import { motion } from "framer-motion";

interface SectionProps {
  no: number;
  title: string;
  colorClass: string;
  children: React.ReactNode;
  clientName?: string;
}

export function Section({ no, title, colorClass, children, clientName }: SectionProps) {
  return (
    <div data-pdf-section="section" className="report-page relative mb-6 print:mb-0 print:bg-white print:text-gray-900 print:shadow-none" style={{ pageBreakBefore: "always" }}>
      {/* Print header - client name left, Ank Darppan right */}
      <div className="hidden print:flex items-center justify-between border-b border-amber-200 pb-2 mb-6 px-2">
        <span className="font-cinzel text-[9pt] text-gray-400 tracking-wider uppercase">{clientName || "Client Report"}</span>
        <div className="flex items-center gap-2">
          <span className="font-cinzel text-[9pt] text-amber-700 tracking-widest font-bold">ANK DARPPAN</span>
        </div>
      </div>

      {/* Section title bar */}
      <div className={`flex items-center gap-3 px-5 py-4 rounded-xl mb-6 ${colorClass} print:rounded-none print:bg-amber-50/50 print:border-l-4 print:border-amber-500 print:py-3`}>
        <span className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary font-cinzel shrink-0 print:bg-amber-100 print:border-amber-300 print:text-amber-800">
          {no}
        </span>
        <span className="font-cinzel font-bold text-sm tracking-[0.2em] text-foreground uppercase print:text-gray-800">
          {title}
        </span>
      </div>

      {/* Content always visible */}
      <div className="px-2 print:px-4 print:text-[10pt] leading-relaxed">
        {children}
      </div>

      {/* Print footer - Ank Darppan | Aapke Ank | Section no */}
      <div className="hidden print:flex items-center justify-between border-t border-amber-100 pt-3 mt-auto absolute bottom-8 left-8 right-8">
        <span className="font-cinzel text-[8pt] text-amber-700/60 font-bold tracking-widest uppercase">Ank Darppan</span>
        <span className="font-cinzel text-[8pt] text-gray-400 font-semibold tracking-[0.3em] uppercase">Aapke Ank</span>
        <span className="font-cinzel text-[8pt] text-gray-300 tracking-widest uppercase">Page {no + 1}</span>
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
      <span className="font-bold w-10 text-right text-primary font-cinzel print:text-gray-800">{pct}%</span>
    </div>
  );
}

export function InfoRow({ label, val }: { label: string; val: string | number }) {
  return (
    <div className="flex items-start border-b border-border/30 py-2 last:border-0 text-sm print:border-gray-200">
      <span className="text-muted-foreground flex-1 print:text-gray-600">{label}</span>
      <span className="font-semibold text-primary font-cinzel print:text-gray-900">{val}</span>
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
