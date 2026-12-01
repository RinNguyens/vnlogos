// Gốm Biên Hoà line icon (Tân Vạn, Hoá An (Biên Hoà cũ) · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomBienHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Biên Hoà". */
  title?: string;
};

/** Gốm Biên Hoà, Tân Vạn, Hoá An (Biên Hoà cũ) · Đồng Nai. Line icon on the 24 px grid. */
export function GomBienHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Biên Hoà", ...props }: GomBienHoaIconProps) {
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
      <path d="M8 4h8"/><path d="M8.5 4c0 2 .5 2.5 0 3C5 8.5 4 12 5 15.5 6 19 9 20 12 20s6-1 7-4.5c1-3.5 0-7-3.5-8.5-.5-.5 0-1 0-3"/><path d="M6.5 10.5l1.8 1.5 1.8-1.5 1.8 1.5 1.8-1.5 1.8 1.5 1.8-1.5"/><circle cx="12" cy="15" r="1.4"/>
    </svg>
  );
}

export default GomBienHoaIcon;
