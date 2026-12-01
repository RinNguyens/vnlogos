// Đền Cuông line icon (núi Mộ Dạ, Diễn Châu · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenCuongDienChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đền Cuông". */
  title?: string;
};

/** Đền Cuông, núi Mộ Dạ, Diễn Châu · Nghệ An. Line icon on the 24 px grid. */
export function DenCuongDienChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Đền Cuông", ...props }: DenCuongDienChauIconProps) {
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
      <path d="M2 20 10.2 6.2c.8-1.4 2.4-1.4 3.2 0L22 20"/><path d="M5.4 20h1.6v-1.6h1.6v-1.6h1.6v-1.6h1.6"/><path d="M12.6 12.4c1 0 1.6-.6 2-1.4h3c.4.8 1 1.4 2 1.4Z"/><path d="M14 12.4v1.8M18.2 12.4v1.8"/><path d="M2 20h20"/>
    </svg>
  );
}

export default DenCuongDienChauIcon;
