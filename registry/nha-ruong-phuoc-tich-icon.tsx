// Nhà rường Phước Tích line icon (Phong Điền cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaRuongPhuocTichIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà rường Phước Tích". */
  title?: string;
};

/** Nhà rường Phước Tích, Phong Điền cũ · Huế. Line icon on the 24 px grid. */
export function NhaRuongPhuocTichIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà rường Phước Tích", ...props }: NhaRuongPhuocTichIconProps) {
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
      <path d="M2 21h20"/><path d="M2.6 12C4.8 11.6 6.6 8 8 5.4h8c1.4 2.6 3.2 6.2 5.4 6.6"/><path d="M5 12v7.4h14V12"/><path d="M9.4 19.4v-5h5.2v5"/>
    </svg>
  );
}

export default NhaRuongPhuocTichIcon;
