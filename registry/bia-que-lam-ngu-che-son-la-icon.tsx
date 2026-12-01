// Văn bia Quế Lâm ngự chế line icon (động La · phường Tô Hiệu · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BiaQueLamNguCheSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Văn bia Quế Lâm ngự chế". */
  title?: string;
};

/** Văn bia Quế Lâm ngự chế, động La · phường Tô Hiệu · Sơn La. Line icon on the 24 px grid. */
export function BiaQueLamNguCheSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Văn bia Quế Lâm ngự chế", ...props }: BiaQueLamNguCheSonLaIconProps) {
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
      <path d="M2 3h20v12.4c-2 .4-3.6-.4-4.6-1.6-1 1-2.4 1.2-3.6.4L13 16H2"/><path d="M5.4 6h9v5.4h-9Z"/><path d="M7 8.4h6"/><path d="M2 20c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/>
    </svg>
  );
}

export default BiaQueLamNguCheSonLaIcon;
