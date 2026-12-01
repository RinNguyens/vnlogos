// Bàu Trắng line icon (Bắc Bình · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BauTrangBacBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bàu Trắng". */
  title?: string;
};

/** Bàu Trắng, Bắc Bình · Lâm Đồng. Line icon on the 24 px grid. */
export function BauTrangBacBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Bàu Trắng", ...props }: BauTrangBacBinhIconProps) {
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
      <path d="M2 10c2-3 4.4-4.4 7-3.2C11.6 4 15 3.6 18 5.6c1.6-.4 3 0 4 1"/><path d="M2 13h20"/><path d="M7 22v-4.4M7 17.6c-1.4-.6-2.2-1.8-2-3.2 1.2-.2 1.8.4 2 1 .2-.6.8-1.2 2-1 .2 1.4-.6 2.6-2 3.2Z"/><path d="M16 22v-2.4M16 19.6c-1.2-.4-1.8-1.4-1.6-2.6 1 0 1.4.4 1.6.8.2-.4.6-.8 1.6-.8.2 1.2-.4 2.2-1.6 2.6Z"/>
    </svg>
  );
}

export default BauTrangBacBinhIcon;
