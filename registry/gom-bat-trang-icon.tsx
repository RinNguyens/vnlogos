// Gốm Bát Tràng line icon (Gia Lâm · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomBatTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Bát Tràng". */
  title?: string;
};

/** Gốm Bát Tràng, Gia Lâm · Hà Nội. Line icon on the 24 px grid. */
export function GomBatTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Bát Tràng", ...props }: GomBatTrangIconProps) {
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
      <path d="M9.8 2.6h4.4"/><path d="M10.6 2.6v1.8c0 1-1 1.6-1 2.8 0 1.4-4 2.6-4 7.4 0 3 1.6 5.2 3.4 6.4h6c1.8-1.2 3.4-3.4 3.4-6.4 0-4.8-4-6-4-7.4 0-1.2-1-1.8-1-2.8V2.6"/><path d="M6.4 11h11.2M6.4 18h11.2"/><circle cx="12" cy="14.4" r="1.5"/>
    </svg>
  );
}

export default GomBatTrangIcon;
