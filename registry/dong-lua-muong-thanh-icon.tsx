// Cánh đồng Mường Thanh line icon (lòng chảo Mường Thanh · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongLuaMuongThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cánh đồng Mường Thanh". */
  title?: string;
};

/** Cánh đồng Mường Thanh, lòng chảo Mường Thanh · Điện Biên. Line icon on the 24 px grid. */
export function DongLuaMuongThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cánh đồng Mường Thanh", ...props }: DongLuaMuongThanhIconProps) {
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
      <path d="M5 21C7 15 9 10 13 5"/><path d="M13 5c3 .6 5.4 3.6 6 8"/><path d="M14.8 6.4l1.4-1.4M16.6 8.4l1.8-.8M17.8 10.8l1.8-.4M13 8.6l-.6 1.8M14.8 10.8l-.4 1.8"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DongLuaMuongThanhIcon;
