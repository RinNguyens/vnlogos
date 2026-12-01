// Cá chép tiễn ông Táo line icon (23 tháng Chạp · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaChepOngTaoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cá chép tiễn ông Táo". */
  title?: string;
};

/** Cá chép tiễn ông Táo, 23 tháng Chạp · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function CaChepOngTaoIcon({ size = 24, color, strokeWidth = 1.75, title = "Cá chép tiễn ông Táo", ...props }: CaChepOngTaoIconProps) {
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
      <path d="M6 16.6h12c0 2-2.6 3.4-6 3.4s-6-1.4-6-3.4Z"/><path d="M7 10.4 C8.8 7.3 12.3 5.7 15.4 5.3 C17.5 5.1 19.2 5.6 20.2 6.9 C20 8.5 18.8 9.6 16.8 10.4 C13.8 11.6 10.1 12.2 7 10.4Z"/><path d="M7 10.4 L2.7 8.1 L4.6 11.1 L4.4 14.6Z"/><path d="M10.1 7.2 L11.2 4.1 L14.8 5.4"/><path d="M20 7.8 L21.1 9.4"/><circle cx="17.4" cy="7.0" r=".6"/>
    </svg>
  );
}

export default CaChepOngTaoIcon;
