// Thổ cẩm Ê Đê line icon (Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamEDeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Ê Đê". */
  title?: string;
};

/** Thổ cẩm Ê Đê, Đắk Lắk. Line icon on the 24 px grid. */
export function ThoCamEDeIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Ê Đê", ...props }: ThoCamEDeIconProps) {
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
      <path d="M3 7.4l17.6-3.6M3.4 20.2L21 16.6"/><path d="M4 12.2L20 9v6L4 18.2Z"/><path d="M4 15.2l16-3.2"/><path d="M6.6 7l.8 4.4M11 6l.8 4.4M15.4 5.2l.8 4.2"/>
    </svg>
  );
}

export default ThoCamEDeIcon;
