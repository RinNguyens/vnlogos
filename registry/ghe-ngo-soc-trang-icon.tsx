// Đua ghe ngo Sóc Trăng line icon (Sông Maspéro · Sóc Trăng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GheNgoSocTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đua ghe ngo Sóc Trăng". */
  title?: string;
};

/** Đua ghe ngo Sóc Trăng, Sông Maspéro · Sóc Trăng · Cần Thơ. Line icon on the 24 px grid. */
export function GheNgoSocTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Đua ghe ngo Sóc Trăng", ...props }: GheNgoSocTrangIconProps) {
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
      <circle cx="12" cy="5.5" r="3"/><path d="M1.8 13.2c.4 1.6 1.4 2.4 3 2.4h13.4c1.8 0 3-2 3.4-4.6.2-1-.4-1.8-.8-2"/><path d="M5 15.6c-1.6 1.6 15 1.6 13.2 0"/><path d="M6.5 12.8l-2 5M10.5 12.8l-2 5M14.5 12.8l-2 5"/><path d="M2 20.5h20"/>
    </svg>
  );
}

export default GheNgoSocTrangIcon;
