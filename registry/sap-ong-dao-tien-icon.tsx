// Váy sáp ong Dao Tiền line icon (Nguyên Bình cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SapOngDaoTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Váy sáp ong Dao Tiền". */
  title?: string;
};

/** Váy sáp ong Dao Tiền, Nguyên Bình cũ · Cao Bằng. Line icon on the 24 px grid. */
export function SapOngDaoTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Váy sáp ong Dao Tiền", ...props }: SapOngDaoTienIconProps) {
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
      <path d="M2.6 3.6h18.8"/><path d="M5 3.6v14.8c2.4.8 4.6-.4 7 .4s4.6-.4 7 .4V3.6"/><path d="M7.2 7.6l1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4"/><path d="M12 11.2l1.8 1.8-1.8 1.8-1.8-1.8Z"/>
    </svg>
  );
}

export default SapOngDaoTienIcon;
