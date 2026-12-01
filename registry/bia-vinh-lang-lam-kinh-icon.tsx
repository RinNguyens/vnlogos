// Bia Vĩnh Lăng · Lam Kinh line icon (Lam Sơn, Thọ Xuân · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BiaVinhLangLamKinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bia Vĩnh Lăng · Lam Kinh". */
  title?: string;
};

/** Bia Vĩnh Lăng · Lam Kinh, Lam Sơn, Thọ Xuân · Thanh Hoá. Line icon on the 24 px grid. */
export function BiaVinhLangLamKinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Bia Vĩnh Lăng · Lam Kinh", ...props }: BiaVinhLangLamKinhIconProps) {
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
      <path d="M9 14.6V5.6c0-2.4 6-2.4 6 0v9"/><path d="M11 8.4v3.6M13 8.4v3.6"/><path d="M4.6 20c0-3 3-5.2 7.4-5.2s7.4 2.2 7.4 5.2Z"/><path d="M4.8 17.4c-1.4.2-2.6-.6-2.6-1.8 0-1 .8-1.6 1.8-1.4l1.6 1.4"/><path d="M2 20h20"/>
    </svg>
  );
}

export default BiaVinhLangLamKinhIcon;
