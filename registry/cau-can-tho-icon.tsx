// Cầu Cần Thơ line icon (Sông Hậu · Cái Răng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauCanThoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Cần Thơ". */
  title?: string;
};

/** Cầu Cần Thơ, Sông Hậu · Cái Răng · Cần Thơ. Line icon on the 24 px grid. */
export function CauCanThoIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Cần Thơ", ...props }: CauCanThoIconProps) {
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
      <path d="M5 18 7 4l2 14M15 18l2-14 2 14"/><path d="M1.5 14h21"/><path d="M7 6 2 14M7 6l5 8M17 6l-5 8M17 6l5 8"/><path d="M3 21h18"/>
    </svg>
  );
}

export default CauCanThoIcon;
