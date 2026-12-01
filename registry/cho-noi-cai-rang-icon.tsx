// Chợ nổi Cái Răng line icon (Sông Cần Thơ · Cái Răng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChoNoiCaiRangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chợ nổi Cái Răng". */
  title?: string;
};

/** Chợ nổi Cái Răng, Sông Cần Thơ · Cái Răng · Cần Thơ. Line icon on the 24 px grid. */
export function ChoNoiCaiRangIcon({ size = 24, color, strokeWidth = 1.75, title = "Chợ nổi Cái Răng", ...props }: ChoNoiCaiRangIconProps) {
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
      <path d="M2.5 15.5c3 1.4 15 1.4 19-.6l-1.2 2.6c-4 1.6-12.6 1.6-16.4 0Z"/><path d="M7 15.6V2.5"/><path d="M7 4.5h2v1.2"/><circle cx="9" cy="7.4" r="1.7"/><path d="M7 9.5H5v1"/><circle cx="5" cy="12.2" r="1.6"/><path d="M12 15.4v-2.6c0-1.6 1.6-2.4 3.4-2.4s3.4.8 3.4 2.4v2.4"/><path d="M3 21h4M10 21h8"/>
    </svg>
  );
}

export default ChoNoiCaiRangIcon;
