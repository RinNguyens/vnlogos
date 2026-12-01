// Chùa Thiên Mụ line icon (Đồi Hà Khê, bờ sông Hương · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaThienMuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Thiên Mụ". */
  title?: string;
};

/** Chùa Thiên Mụ, Đồi Hà Khê, bờ sông Hương · Huế. Line icon on the 24 px grid. */
export function ChuaThienMuIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Thiên Mụ", ...props }: ChuaThienMuIconProps) {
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
      <path d="M2 21h20"/><path d="M7 18h10"/><path d="M8.5 18v-3h7v3"/><path d="M7.6 15h8.8"/><path d="M9.2 15v-2.6h5.6V15"/><path d="M8.4 12.4h7.2"/><path d="M9.8 12.4V10h4.4v2.4"/><path d="M9.2 10h5.6"/><path d="M10.4 10V7.8h3.2V10"/><path d="M10 7.8h4"/><path d="M12 7.8V3"/>
    </svg>
  );
}

export default ChuaThienMuIcon;
