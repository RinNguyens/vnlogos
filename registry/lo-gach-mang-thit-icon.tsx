// Lò gạch gốm Mang Thít line icon (Mang Thít · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LoGachMangThitIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lò gạch gốm Mang Thít". */
  title?: string;
};

/** Lò gạch gốm Mang Thít, Mang Thít · Vĩnh Long. Line icon on the 24 px grid. */
export function LoGachMangThitIcon({ size = 24, color, strokeWidth = 1.75, title = "Lò gạch gốm Mang Thít", ...props }: LoGachMangThitIconProps) {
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
      <path d="M2 18c0-5.6 3.4-9 7.6-9s7.6 3.4 7.6 9"/><path d="M16.6 18V5h3v13"/><path d="M7.6 18v-2.4a2 2 0 0 1 4 0V18"/><path d="M18 3.6c-.5-.6 0-1.2-.3-1.6"/><path d="M2 18h20"/><path d="M3 21h6M13 21h8"/>
    </svg>
  );
}

export default LoGachMangThitIcon;
