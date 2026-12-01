// Áo Nùng Phàn Slình line icon (Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type AoNungPhanSlinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Áo Nùng Phàn Slình". */
  title?: string;
};

/** Áo Nùng Phàn Slình, Lạng Sơn. Line icon on the 24 px grid. */
export function AoNungPhanSlinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Áo Nùng Phàn Slình", ...props }: AoNungPhanSlinhIconProps) {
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
      <path d="M3.6 3.6h16.8"/><path d="M9.4 5.4c1.6.6 3.6.6 5.2 0l4.6 2.2 1.6 4.4-2.4.6-1.2-2.6V20H6.8v-9.4L5.6 13.2 3.2 12.6l1.6-4.4Z"/><path d="M9.6 5.6c.6 1.6 1.4 2.4 2.4 2.8V20"/><path d="M12 8.4c1-.4 1.8-1.2 2.4-2.8"/>
    </svg>
  );
}

export default AoNungPhanSlinhIcon;
