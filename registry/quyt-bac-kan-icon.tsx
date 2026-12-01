// Quýt Bắc Kạn line icon (Quang Thuận · Bạch Thông · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type QuytBacKanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Quýt Bắc Kạn". */
  title?: string;
};

/** Quýt Bắc Kạn, Quang Thuận · Bạch Thông · Thái Nguyên. Line icon on the 24 px grid. */
export function QuytBacKanIcon({ size = 24, color, strokeWidth = 1.75, title = "Quýt Bắc Kạn", ...props }: QuytBacKanIconProps) {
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
      <path d="M2 5c5 0 9 1.6 12 3.6 2 1.2 4.4 1 7-.6"/><circle cx="7.6" cy="12.4" r="3"/><circle cx="14" cy="14.6" r="3.6"/><circle cx="19.4" cy="18.6" r="2.2"/><path d="M7.6 6.4v3M14 8.6v2.4M19.4 9.6v6.8"/><path d="M17.6 6.6c1-.2 2 .2 2.6 1"/>
    </svg>
  );
}

export default QuytBacKanIcon;
