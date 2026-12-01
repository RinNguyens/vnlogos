// Khuê Văn Các line icon (Văn Miếu – Quốc Tử Giám · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhueVanCacIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khuê Văn Các". */
  title?: string;
};

/** Khuê Văn Các, Văn Miếu – Quốc Tử Giám · Hà Nội. Line icon on the 24 px grid. */
export function KhueVanCacIcon({ size = 24, color, strokeWidth = 1.75, title = "Khuê Văn Các", ...props }: KhueVanCacIconProps) {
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
      <path d="M7.6 5.4c1.2 0 2-.7 2.4-2h4c.4 1.3 1.2 2 2.4 2Z"/><path d="M4 9.4c1.8 0 3-.8 3.6-2h8.8c.6 1.2 1.8 2 3.6 2Z"/><path d="M7.8 9.4V15M16.2 9.4V15"/><circle cx="12" cy="12.2" r=".8"/><path d="M6 15h12"/><path d="M8.6 15v5M15.4 15v5"/><path d="M3.5 20h17"/>
    </svg>
  );
}

export default KhueVanCacIcon;
