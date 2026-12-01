// Thạp đồng Đông Sơn line icon (làng Đông Sơn, Hàm Rồng · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapDongDongSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thạp đồng Đông Sơn". */
  title?: string;
};

/** Thạp đồng Đông Sơn, làng Đông Sơn, Hàm Rồng · Thanh Hoá. Line icon on the 24 px grid. */
export function ThapDongDongSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Thạp đồng Đông Sơn", ...props }: ThapDongDongSonIconProps) {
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
      <path d="M6 6.8h12l-1 13.2H7Z"/><path d="M5 6.8c0-2.2 14-2.2 14 0"/><path d="M11 3.2h2v1.6"/><path d="M6.4 10.6h11.2M6.8 15.4h10.4"/><path d="M7 13.2l1.2-1 1.2 1 1.2-1 1.2 1 1.2-1 1.2 1 1.2-1 1.2 1"/><path d="M5.6 8.2c-1.6 0-1.6 2.4 0 2.4M18.4 8.2c1.6 0 1.6 2.4 0 2.4"/>
    </svg>
  );
}

export default ThapDongDongSonIcon;
