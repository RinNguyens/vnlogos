// Bia Lê Lợi line icon (Nậm Nhùn cũ · bờ sông Đà · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BiaLeLoiNamNhunIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bia Lê Lợi". */
  title?: string;
};

/** Bia Lê Lợi, Nậm Nhùn cũ · bờ sông Đà · Lai Châu. Line icon on the 24 px grid. */
export function BiaLeLoiNamNhunIcon({ size = 24, color, strokeWidth = 1.75, title = "Bia Lê Lợi", ...props }: BiaLeLoiNamNhunIconProps) {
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
      <path d="M4.6 17.4 5 5.6C5 4.6 5.8 4 7 4h10c1.2 0 2 .6 2 1.6l.4 11.8Z"/><path d="M8.4 7.6v6.6M12 7.6v6.6M15.6 7.6v6.6"/><path d="M3.6 17.4h16.8"/><path d="M2 21c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/>
    </svg>
  );
}

export default BiaLeLoiNamNhunIcon;
