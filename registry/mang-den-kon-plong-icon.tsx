// Rừng thông Măng Đen line icon (Kon Plông cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MangDenKonPlongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rừng thông Măng Đen". */
  title?: string;
};

/** Rừng thông Măng Đen, Kon Plông cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function MangDenKonPlongIcon({ size = 24, color, strokeWidth = 1.75, title = "Rừng thông Măng Đen", ...props }: MangDenKonPlongIconProps) {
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
      <path d="M12 3l-4 6h2l-3 5h10l-3-5h2Z"/><path d="M5 8l-3 6h6M19 8l3 6h-6"/><path d="M12 14v2"/><path d="M2 17h20"/><path d="M6 20h4M14 20h4"/>
    </svg>
  );
}

export default MangDenKonPlongIcon;
