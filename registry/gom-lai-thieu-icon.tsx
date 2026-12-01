// Gốm Lái Thiêu line icon (Lái Thiêu · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomLaiThieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Lái Thiêu". */
  title?: string;
};

/** Gốm Lái Thiêu, Lái Thiêu · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function GomLaiThieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Lái Thiêu", ...props }: GomLaiThieuIconProps) {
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
      <path d="M3 10h18c-.6 5-4 8-9 8s-8.4-3-9-8Z"/><path d="M9.5 18l.5 3h4l.5-3"/><path d="M4.5 12.5h15"/><path d="M10 15c.5-1.5 2.5-1.8 3.5-.8l1.5-1.2"/>
    </svg>
  );
}

export default GomLaiThieuIcon;
