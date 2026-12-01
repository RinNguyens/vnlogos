// Chuông chùa Viên Minh line icon (Hưng Đạo · TP Cao Bằng · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuongVienMinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chuông chùa Viên Minh". */
  title?: string;
};

/** Chuông chùa Viên Minh, Hưng Đạo · TP Cao Bằng · Cao Bằng. Line icon on the 24 px grid. */
export function ChuongVienMinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chuông chùa Viên Minh", ...props }: ChuongVienMinhIconProps) {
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
      <path d="M2.4 3.6h19.2M4.2 3.6V21M19.8 3.6V21"/><path d="M12 3.6v1.6"/><path d="M10.4 6.8a1.6 1.6 0 0 1 3.2 0"/><path d="M8.4 8.2c0-1.4 7.2-1.4 7.2 0l.4 8.2c.4.6 1 1 1.6 1.2H6.4c.6-.2 1.2-.6 1.6-1.2Z"/><path d="M8.2 11.2h7.6M12 8v3.2"/><circle cx="10" cy="14.6" r=".9"/>
    </svg>
  );
}

export default ChuongVienMinhIcon;
