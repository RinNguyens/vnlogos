// Ruộng bậc thang Mù Cang Chải line icon (La Pán Tẩn, Chế Cu Nha, Dế Xu Phình · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RuongBacThangMuCangChaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ruộng bậc thang Mù Cang Chải". */
  title?: string;
};

/** Ruộng bậc thang Mù Cang Chải, La Pán Tẩn, Chế Cu Nha, Dế Xu Phình · Lào Cai. Line icon on the 24 px grid. */
export function RuongBacThangMuCangChaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Ruộng bậc thang Mù Cang Chải", ...props }: RuongBacThangMuCangChaiIconProps) {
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
      <path d="M7.4 8.6C8.6 6.4 10.2 5.6 12 5.6s3.4.8 4.6 3"/><path d="M4.8 12.6C6.6 9.8 9.2 8.8 12 8.8s5.4 1 7.2 3.8"/><path d="M2.6 16.8C4.8 13.4 8.4 12.2 12 12.2s7.2 1.2 9.4 4.6"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default RuongBacThangMuCangChaiIcon;
