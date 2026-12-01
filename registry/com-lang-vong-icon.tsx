// Cốm làng Vòng line icon (Dịch Vọng · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ComLangVongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cốm làng Vòng". */
  title?: string;
};

/** Cốm làng Vòng, Dịch Vọng · Hà Nội. Line icon on the 24 px grid. */
export function ComLangVongIcon({ size = 24, color, strokeWidth = 1.75, title = "Cốm làng Vòng", ...props }: ComLangVongIconProps) {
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
      <path d="M2.4 18.4c0-1.8 3.8-3.2 8.6-3.2s8.6 1.4 8.6 3.2-3.8 3.2-8.6 3.2-8.6-1.4-8.6-3.2Z"/><path d="M5.8 17c0-4.4 10.4-4.4 10.4 0"/><path d="M15.4 4.6l2 1.2 2-1.2"/><path d="M17.4 4.8V2.4"/><circle cx="17.4" cy="7.4" r="3.4"/>
    </svg>
  );
}

export default ComLangVongIcon;
