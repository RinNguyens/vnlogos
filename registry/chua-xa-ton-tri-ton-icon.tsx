// Chùa Xà Tón line icon (Tri Tôn · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaXaTonTriTonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Xà Tón". */
  title?: string;
};

/** Chùa Xà Tón, Tri Tôn · An Giang. Line icon on the 24 px grid. */
export function ChuaXaTonTriTonIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Xà Tón", ...props }: ChuaXaTonTriTonIconProps) {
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
      <path d="M12 2.5v2"/><path d="M8.6 7.6 12 4.5l3.4 3.1"/><path d="M5.4 11 12 6.6l6.6 4.4"/><path d="M3 14l9-5 9 5"/><path d="M5 14v2M19 14v2"/><path d="M3.6 16.4h16.8v2H3.6Z"/><path d="M3 21h18"/><path d="M8 16.4v4.6M16 16.4v4.6"/>
    </svg>
  );
}

export default ChuaXaTonTriTonIcon;
