// Đồn Phồn Xương line icon (Phồn Xương, Yên Thế · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DonPhonXuongYenTheIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồn Phồn Xương". */
  title?: string;
};

/** Đồn Phồn Xương, Phồn Xương, Yên Thế · Bắc Ninh mới. Line icon on the 24 px grid. */
export function DonPhonXuongYenTheIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồn Phồn Xương", ...props }: DonPhonXuongYenTheIconProps) {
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
      <path d="M2.4 13 14 11l7.6 2.2"/><path d="M2.4 13v6l11.6-2v-6M14 17l7.6 2.2v-6"/><path d="M5 15h1.4M8.6 14.4H10M16.6 14.4H18"/><path d="M7 11.6l3.6-5.6h6l3.4 5.4"/><path d="M2 21.4h20"/>
    </svg>
  );
}

export default DonPhonXuongYenTheIcon;
