// Trảng cỏ Bù Lạch line icon (Bù Đăng · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrangCoBuLachIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trảng cỏ Bù Lạch". */
  title?: string;
};

/** Trảng cỏ Bù Lạch, Bù Đăng · Đồng Nai. Line icon on the 24 px grid. */
export function TrangCoBuLachIcon({ size = 24, color, strokeWidth = 1.75, title = "Trảng cỏ Bù Lạch", ...props }: TrangCoBuLachIconProps) {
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
      <path d="M2 11c2-1.5 4-1.5 6-.5s4-1 6-.5 5-.5 8 .5"/><path d="M2 16h20"/><path d="M15.5 16v-4"/><circle cx="15.5" cy="9.8" r="2.4"/><ellipse cx="7" cy="19" rx="3" ry="1"/>
    </svg>
  );
}

export default TrangCoBuLachIcon;
