// Đàn tính line icon (Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanTinhCaoBangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn tính". */
  title?: string;
};

/** Đàn tính, Cao Bằng. Line icon on the 24 px grid. */
export function DanTinhCaoBangIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn tính", ...props }: DanTinhCaoBangIconProps) {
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
      <circle cx="7.6" cy="16.4" r="5"/><path d="M11 12.8 19.2 3.6"/><path d="M19.2 3.6c.4-1.2 2-1.4 2.4-.4.4.8-.4 1.6-1.2 1.2"/><path d="M5.4 18.6l3.8-3.8"/><path d="M18.4 5.6l1.2 1.4"/><path d="M20 4.6c-.2 1.6.2 2.8.8 3.6"/>
    </svg>
  );
}

export default DanTinhCaoBangIcon;
