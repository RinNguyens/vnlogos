// Chùa Dơi line icon (Sóc Trăng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaDoiSocTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Dơi". */
  title?: string;
};

/** Chùa Dơi, Sóc Trăng · Cần Thơ. Line icon on the 24 px grid. */
export function ChuaDoiSocTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Dơi", ...props }: ChuaDoiSocTrangIconProps) {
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
      <path d="M8 2.6v2"/><path d="M5.4 7.6 8 4.6l2.6 3"/><path d="M3.4 11 8 7l4.6 4"/><path d="M1.5 14.6 8 10.4l6.5 4.2"/><path d="M3 14.6v5.4h10v-5.4"/><path d="M14 4c3-1 5-1 8-2"/><path d="M17 4v1.4c-.8.4-.8 2.4 0 3.4.8-1 .8-3 0-3.4M20.4 3v1.4c-.8.4-.8 2.4 0 3.4.8-1 .8-3 0-3.4"/><path d="M1.5 20.5h21"/>
    </svg>
  );
}

export default ChuaDoiSocTrangIcon;
