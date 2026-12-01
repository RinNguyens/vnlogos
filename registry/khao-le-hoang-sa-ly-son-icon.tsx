// Lễ khao lề thế lính Hoàng Sa line icon (Đặc khu Lý Sơn · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhaoLeHoangSaLySonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ khao lề thế lính Hoàng Sa". */
  title?: string;
};

/** Lễ khao lề thế lính Hoàng Sa, Đặc khu Lý Sơn · Quảng Ngãi. Line icon on the 24 px grid. */
export function KhaoLeHoangSaLySonIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ khao lề thế lính Hoàng Sa", ...props }: KhaoLeHoangSaLySonIconProps) {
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
      <path d="M12 4v13"/><path d="M7 6h10v9H7Z"/><path d="M3 17c3 2 15 2 18 0l-1.6 2.6c-3 1-11.8 1-14.8 0Z"/><path d="M12 4l3 .6-3 .8"/>
    </svg>
  );
}

export default KhaoLeHoangSaLySonIcon;
