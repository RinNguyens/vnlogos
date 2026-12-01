// Nhà tù Sơn La line icon (đồi Khau Cả · phường Tô Hiệu · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaTuSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà tù Sơn La". */
  title?: string;
};

/** Nhà tù Sơn La, đồi Khau Cả · phường Tô Hiệu · Sơn La. Line icon on the 24 px grid. */
export function NhaTuSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà tù Sơn La", ...props }: NhaTuSonLaIconProps) {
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
      <path d="M2.6 20.6V10l1.6-1.4 1.6 1.4 1.6-1.6 1.6 1.6 1.6-1.4V8h4v12.6"/><path d="M6.4 20.6V17a2 2 0 0 1 4 0v3.6"/><path d="M18.4 20.6c-.2-2 .4-3.6-.4-5.4M18.2 17c1.2-.8 2-2 2.4-3.4"/><circle cx="20.8" cy="12.8" r="1"/><circle cx="16.6" cy="14" r="1"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default NhaTuSonLaIcon;
