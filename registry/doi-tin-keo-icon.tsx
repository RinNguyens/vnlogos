// Đồi Tỉn Keo · ATK Định Hoá line icon (Phú Đình · Định Hoá · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DoiTinKeoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồi Tỉn Keo · ATK Định Hoá". */
  title?: string;
};

/** Đồi Tỉn Keo · ATK Định Hoá, Phú Đình · Định Hoá · Thái Nguyên. Line icon on the 24 px grid. */
export function DoiTinKeoIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồi Tỉn Keo · ATK Định Hoá", ...props }: DoiTinKeoIconProps) {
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
      <path d="M2 18c3-5 7-7.6 10-7.6S19 13 22 18"/><path d="M8.6 10.4 11 7.4h2l2.4 3Z"/><path d="M9.8 10.4v2M14.2 10.4v2"/><path d="M3.6 14c0-1.6 1-2.6 2-2.6s2 1 2 2.6M16.4 13.4c0-1.6 1-2.6 2-2.6s2 1 2 2.6"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DoiTinKeoIcon;
