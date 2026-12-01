// Đồng Đại Bái line icon (Đại Bái, Gia Bình · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongDaiBaiGiaBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồng Đại Bái". */
  title?: string;
};

/** Đồng Đại Bái, Đại Bái, Gia Bình · Bắc Ninh mới. Line icon on the 24 px grid. */
export function DongDaiBaiGiaBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồng Đại Bái", ...props }: DongDaiBaiGiaBinhIconProps) {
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
      <path d="M5 8.6h12.6c0 4.4-2.6 7-6.3 7S5 13 5 8.6Z"/><path d="M6.2 8.6V5.4M16.4 8.6V5.4"/><path d="M8.2 7.6c.6-2.4 5.6-2.4 6.2 0"/><path d="M7.4 15l-.8 2.6M11.3 15.6v2M15.2 15l.8 2.6"/><path d="M4 17.6h14.6l.8 2.6H3.2Z"/><path d="M18.6 13.6l3-4"/>
    </svg>
  );
}

export default DongDaiBaiGiaBinhIcon;
