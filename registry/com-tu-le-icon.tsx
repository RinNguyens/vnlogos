// Cốm Tú Lệ line icon (Tú Lệ · Văn Chấn · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ComTuLeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cốm Tú Lệ". */
  title?: string;
};

/** Cốm Tú Lệ, Tú Lệ · Văn Chấn · Lào Cai. Line icon on the 24 px grid. */
export function ComTuLeIcon({ size = 24, color, strokeWidth = 1.75, title = "Cốm Tú Lệ", ...props }: ComTuLeIconProps) {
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
      <path d="M2.6 16.4c0 2 4.2 3.6 9.4 3.6s9.4-1.6 9.4-3.6"/><path d="M2.6 16.4h18.8"/><path d="M6.2 16.4c.4-3.2 2.8-5.2 5.8-5.2s5.4 2 5.8 5.2"/><path d="M4.4 11.6C5 8 6.4 5.4 8.4 3.4"/><path d="M6.6 6.2 5 5.8M7.6 4.6 6.4 3.6"/>
    </svg>
  );
}

export default ComTuLeIcon;
