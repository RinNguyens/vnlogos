// Gốm Chu Ru line icon (Đơn Dương · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomChuRuDonDuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Chu Ru". */
  title?: string;
};

/** Gốm Chu Ru, Đơn Dương · Lâm Đồng. Line icon on the 24 px grid. */
export function GomChuRuDonDuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Chu Ru", ...props }: GomChuRuDonDuongIconProps) {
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
      <path d="M8 4h8c-.6 1-1.2 1.6-1.6 2.4 3.6 1 5.6 3.6 5.4 6.6-.2 3.4-3.2 5.6-7.8 5.6s-7.6-2.2-7.8-5.6c-.2-3 1.8-5.6 5.4-6.6C9.2 5.6 8.6 5 8 4Z"/><path d="M4.2 12.6c4.6 1.4 11 1.4 15.6 0"/><path d="M2 21h20"/>
    </svg>
  );
}

export default GomChuRuDonDuongIcon;
