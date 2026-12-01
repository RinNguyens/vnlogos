// Đền Đông Cuông line icon (Đông Cuông · Văn Yên · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenDongCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đền Đông Cuông". */
  title?: string;
};

/** Đền Đông Cuông, Đông Cuông · Văn Yên · Lào Cai. Line icon on the 24 px grid. */
export function DenDongCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Đền Đông Cuông", ...props }: DenDongCuongIconProps) {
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
      <path d="M3.4 12.4c1.8 0 3-1 3.6-2.6h6c.6 1.6 1.8 2.6 3.6 2.6Z"/><path d="M6 7.6c1.2 0 2-.8 2.4-1.8h3.2c.4 1 1.2 1.8 2.4 1.8Z"/><path d="M8 7.6v2.2M12 7.6v2.2"/><path d="M5 12.4V20.6h10v-8.2"/><path d="M8.6 20.6V17h2.8v3.6"/><path d="M18.6 20.6v-4.4"/><path d="M18.6 16.2c-2 0-2.8-2-1.8-3.4-.6-1.8 1-3.4 2.6-2.8 1.6-.4 2.8 1.4 2 2.8.8 1.8-.4 3.4-2.8 3.4"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default DenDongCuongIcon;
