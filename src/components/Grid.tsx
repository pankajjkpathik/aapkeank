import { motion } from "framer-motion";
import { LO_SHU_LAYOUT, type FullReport } from "@/lib/numerology";
import { DigitCircle } from "./mobile-report/ReportKit";

export function FullGrid({ report, showDefault = false }: { report: FullReport; showDefault?: boolean }) {
  const cols = ["THOUGHT", "WILL", "ACTION"];
  const rows = ["MENTAL", "EMOTIONAL", "PRACTICAL"];
  return (
    <div className="pdf-grid-block pdf-keep-together">
      <div className="flex">
        <div className="w-24 shrink-0" />
        <div className="flex-1 grid grid-cols-3 gap-2 mb-1">
          {cols.map(c => (
            <div key={c} className="text-center text-[10px] font-bold text-primary/70 tracking-[0.2em] py-1 font-cinzel">{c}</div>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex flex-col justify-around w-22 shrink-0">
          {rows.map(r => (
            <div key={r} className="text-right pr-2 text-[10px] font-bold text-primary/70 tracking-wider py-3 font-cinzel">{r}</div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-3 gap-2">
          {LO_SHU_LAYOUT.flat().map((n, idx) => {
            const cnt = showDefault ? 0 : report.grid.counts[n];
            const miss = !showDefault && report.grid.missing.includes(n);
            const rep = !showDefault && cnt > 1;
            return (
              <motion.div
                key={n}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all
                  ${showDefault
                    ? "border-[#E8DFC9] bg-white shadow-sm"
                    : miss
                      ? "border-dashed border-[#C0392B]/30 bg-[#FBF8F1]"
                      : "border-[#E8DFC9] bg-white shadow-sm"
                  }`}
              >
                {showDefault ? (
                  <span className="font-playfair text-2xl font-bold text-[#1A1508]/20">{n}</span>
                ) : cnt > 0 ? (
                  <span className="flex gap-0.5">
                     {Array.from({length: cnt}).map((_, i) => (
                       <DigitCircle key={i} d={n} size={idx === 4 ? 40 : 34} />
                     ))}
                  </span>
                ) : (
                  <span className="font-playfair text-sm text-[#1A1508]/10">{n}</span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PremiumHeroGrid({ report }: { report: FullReport }) {
  return (
    <div className="grid grid-cols-3 gap-2 w-full max-w-[320px] mx-auto pdf-grid-block">
      {LO_SHU_LAYOUT.flat().map((n) => {
        const cnt = report.grid.counts[n];
        const isMissing = report.grid.missing.includes(n);
        return (
          <div key={n} className={`aspect-square rounded-xl border flex items-center justify-center font-playfair font-bold text-xl
            ${cnt > 0 ? "border-[#B8860B] bg-gradient-to-br from-[#FBF8F1] to-white shadow-sm" : "border-[#E8DFC9] bg-[#FBF8F1]/50 text-[#1A1508]/10"}`}>
            {cnt > 0 ? (
              <div className="flex gap-0.5">
                {Array.from({length: cnt}).map((_, i) => (
                  <DigitCircle key={i} d={n} size={32} />
                ))}
              </div>
            ) : n}
          </div>
        );
      })}
    </div>
  );
}

export function MiniGrid({ report, highlight }: { report: FullReport; highlight: number[] }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 w-40 mx-auto my-3 pdf-mini-grid pdf-keep-together">
      {LO_SHU_LAYOUT.flat().map(n => {
        const cnt = report.grid.counts[n];
        const isH = highlight.includes(n);
        const isMissing = report.grid.missing.includes(n);
        return (
          <div key={n} className={`aspect-square rounded-lg border flex items-center justify-center font-playfair font-bold text-sm
            ${isH && cnt > 0 ? "border-[#B8860B] bg-[#B8860B]/10 text-[#B8860B]" : isH && isMissing ? "border-dashed border-[#C0392B]/40 bg-[#C0392B]/5 text-[#C0392B]/60" : "border-[#E8DFC9]/40 bg-[#FBF8F1]/50 text-[#1A1508]/10"}`}>
            {isH ? (cnt > 0 ? Array(cnt).fill(n).join("") : n) : ""}
          </div>
        );
      })}
    </div>
  );
}
