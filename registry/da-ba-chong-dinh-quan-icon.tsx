// Đá Ba Chồng line icon (Định Quán · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DaBaChongDinhQuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đá Ba Chồng". */
  title?: string;
};

/** Đá Ba Chồng, Định Quán · Đồng Nai. Line icon on the 24 px grid. */
export function DaBaChongDinhQuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Đá Ba Chồng", ...props }: DaBaChongDinhQuanIconProps) {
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
      <ellipse cx="12" cy="17" rx="6.5" ry="3"/><ellipse cx="13" cy="11.5" rx="4.5" ry="2.5"/><ellipse cx="11.5" cy="6.5" rx="2.8" ry="2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DaBaChongDinhQuanIcon;
