// Gốm Phù Lãng line icon (Phù Lãng, Quế Võ · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomPhuLangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Phù Lãng". */
  title?: string;
};

/** Gốm Phù Lãng, Phù Lãng, Quế Võ · Bắc Ninh mới. Line icon on the 24 px grid. */
export function GomPhuLangIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Phù Lãng", ...props }: GomPhuLangIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M7.4 4h7.2"/><path d="M8 4.4 7.8 6C4.6 7.4 3 10 3.2 13.4c.2 4 2.8 6.6 7.8 6.6s7.6-2.6 7.8-6.6c.2-3.4-1.4-6-4.6-7.4l-.2-1.6"/><path d="M5.6 9.6c.2 1.6.6 2.6 1.4 3.2.4-1.4.6-2.4 1.8-3.4.6 1.2 1.2 2.2 2.2 2.8.6-1 1.2-2 2.4-2.8"/><path d="M3.4 14.6h15.2"/><path d="M19 20h3"/>
    </svg>
  );
}

export default GomPhuLangIcon;
