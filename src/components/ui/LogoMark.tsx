import { useId } from "react";

export function LogoMark({ className = "" }: { className?: string }) {
  const id = `lm${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 390 585" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="585">
          <stop offset="0" stopColor="#f6e2b6" />
          <stop offset=".5" stopColor="#e3bd82" />
          <stop offset="1" stopColor="#b4834a" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path className="[transform-box:fill-box]" d="M195 0 390 585H292L195 292 98 585H0Z" />
        <path className="[transform-box:fill-box]" d="M118 440H272V492H118Z" />
      </g>
    </svg>
  );
}
