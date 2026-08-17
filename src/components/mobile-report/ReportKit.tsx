import type { ReactNode } from "react";

import premiumLogo from "@/assets/ank-darppan-logo-premium.png.asset.json";

/* ── Faint mandala watermark (inline SVG, ~0.04 opacity) ─────────────────── */
function Watermark() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="mreport-watermark"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke="#B8860B" strokeWidth="1.2">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="104" />
        <circle cx="200" cy="200" r="58" />
        <circle cx="200" cy="200" r="24" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <ellipse cx="200" cy="118" rx="26" ry="72" />
            <line x1="200" y1="44" x2="200" y2="356" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ── Page shell: running header + footer, single page-number source ──────── */
export function ReportPage({
  pageNumber,
  clientName,
  dob,
  children,
  variant = "content",
}: {
  pageNumber: number;
  clientName: string;
  dob: string;
  children: ReactNode;
  variant?: "content" | "cover";
}) {
  return (
    <div
      data-pdf-section={variant === "cover" ? "cover" : "section"}
      className={`mreport-page ${variant === "cover" ? "mreport-cover" : ""}`}
    >
      <Watermark />
      {variant === "content" && (
        <header className="mreport-header">
          <span className="mreport-header-name">{clientName}</span>
          <span className="mreport-header-dob">DOB {dob}</span>
        </header>
      )}

      <div className="mreport-body">{children}</div>

      <footer className="mreport-footer">
        <span className="mreport-brand">ANK DARPPAN</span>
        <span className="mreport-tagline">AAPKE ANK</span>
        <span className="mreport-pageno">Page {pageNumber}</span>
      </footer>
    </div>
  );
}

/* ── Section title with gold medallion + hairline ────────────────────────── */
export function SectionTitle({ no, title, subtitle }: { no: number; title: string; subtitle?: string }) {
  return (
    <div className="mreport-sectionhead">
      <div className="mreport-medallion">{no}</div>
      <div className="mreport-sectionhead-text">
        <h2 className="mreport-h2">{title}</h2>
        {subtitle && <p className="mreport-sub">{subtitle}</p>}
      </div>
    </div>
  );
}

export function Card({
  children,
  tone = "plain",
  className = "",
}: {
  children: ReactNode;
  tone?: "plain" | "benefic" | "neutral" | "malefic" | "gold";
  className?: string;
}) {
  return <div className={`mreport-card mreport-card--${tone} ${className}`}>{children}</div>;
}

export function StatusTag({ tone, label }: { tone: "benefic" | "neutral" | "malefic"; label: string }) {
  return <span className={`mreport-tag mreport-tag--${tone}`}>{label}</span>;
}

export function DigitCircle({ d, size = 34 }: { d: string | number; size?: number }) {
  return (
    <span className="mreport-digit" style={{ width: size, height: size, fontSize: size * 0.46 }}>
      {d}
    </span>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className="mreport-pill">{children}</span>;
}

export function GoldButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="mreport-btn" href={href} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}

export function Banner({
  tone = "gold",
  children,
}: {
  tone?: "gold" | "benefic" | "malefic";
  children: ReactNode;
}) {
  return <div className={`mreport-banner mreport-banner--${tone}`}>{children}</div>;
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="mreport-list">
      {items.map((t, i) => (
        <li key={i}>
          <span className="mreport-bullet">✦</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Row({ label, val }: { label: string; val: string | number }) {
  return (
    <div className="mreport-row">
      <span className="mreport-row-label">{label}</span>
      <span className="mreport-row-val">{val}</span>
    </div>
  );
}

/* ── Circular progress ring (SVG, gold gradient stroke) ──────────────────── */
export function ScoreRing({
  score,
  size = 168,
  stroke = 14,
  label,
  idSuffix = "",
}: {
  score: number;
  size?: number;
  stroke?: number;
  label?: string;
  idSuffix?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score));
  const gid = `mreport-goldgrad${idSuffix}`;
  return (
    <div className="mreport-ring" style={{ width: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E7C871" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E8DFC9" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(c * pct) / 100} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="mreport-ring-center">
        <span className="mreport-ring-value" style={{ fontSize: size * 0.26 }}>
          {pct}
          <em>%</em>
        </span>
        {label && <span className="mreport-ring-label">{label}</span>}
      </div>
    </div>
  );
}

export function StatChip({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="mreport-statchip">
      <span className="mreport-statchip-value">{value}</span>
      <span className="mreport-statchip-label">{label}</span>
    </div>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return <img src={premiumLogo.url} alt="Ank Darppan" className={className} />;
}
