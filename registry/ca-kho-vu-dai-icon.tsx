// Cá kho Vũ Đại line icon (Lý Nhân · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaKhoVuDaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cá kho Vũ Đại". */
  title?: string;
};

/** Cá kho Vũ Đại, Lý Nhân · Ninh Bình mới. Line icon on the 24 px grid. */
export function CaKhoVuDaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Cá kho Vũ Đại", ...props }: CaKhoVuDaiIconProps) {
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
      <ellipse cx="12" cy="10" rx="8.5" ry="2"/><path d="M3.6 10.4c-.2 5.6 3.6 9.6 8.4 9.6s8.6-4 8.4-9.6"/><path d="M15.6 9.4l2.6-2.6.2 2.2 1.4 1"/><path d="M9 6.2c-.8-1 .8-1.6 0-2.6M12 5.8c-.8-1 .8-1.6 0-2.6"/><path d="M5.4 14.6c2 .8 4.2 1.2 6.6 1.2s4.6-.4 6.6-1.2"/><path d="M3.6 12.2H2.2M20.4 12.2h1.4"/><path d="M8.5 21.2h7"/>
    </svg>
  );
}

export default CaKhoVuDaiIcon;
