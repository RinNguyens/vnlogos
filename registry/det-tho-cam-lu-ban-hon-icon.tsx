// Dệt thổ cẩm Lự line icon (Bản Hon · Tam Đường cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DetThoCamLuBanHonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dệt thổ cẩm Lự". */
  title?: string;
};

/** Dệt thổ cẩm Lự, Bản Hon · Tam Đường cũ · Lai Châu. Line icon on the 24 px grid. */
export function DetThoCamLuBanHonIcon({ size = 24, color, strokeWidth = 1.75, title = "Dệt thổ cẩm Lự", ...props }: DetThoCamLuBanHonIconProps) {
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
      <path d="M5 3v18M19 3v18"/><path d="M3.6 3.4h16.8"/><path d="M6.6 9.4h10.8v8H6.6Z"/><path d="M7 13l1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4"/><path d="M3.6 19h16.8"/>
    </svg>
  );
}

export default DetThoCamLuBanHonIcon;
