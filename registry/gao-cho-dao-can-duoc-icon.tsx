// Gạo nàng thơm Chợ Đào line icon (Mỹ Lệ (Cần Đước cũ) · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GaoChoDaoCanDuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gạo nàng thơm Chợ Đào". */
  title?: string;
};

/** Gạo nàng thơm Chợ Đào, Mỹ Lệ (Cần Đước cũ) · Tây Ninh. Line icon on the 24 px grid. */
export function GaoChoDaoCanDuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Gạo nàng thơm Chợ Đào", ...props }: GaoChoDaoCanDuocIconProps) {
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
      <path d="M5 21c0-6 1.5-12 4.5-16M8 21c.5-5 2-9 4-12"/><path d="M9.5 5l-1.5 1M10.5 8 9 9M11.5 11.5 10 12.3"/><path d="M12 15h9c-.3 3-2.2 5-4.5 5s-4.2-2-4.5-5Z"/><path d="M14 12c0-1 1-1.2 1-2.2M17.5 12c0-1 1-1.2 1-2.2"/>
    </svg>
  );
}

export default GaoChoDaoCanDuocIcon;
