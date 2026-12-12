// Cây còn Lồng tông line icon (Lâm Bình · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayConLongTongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây còn Lồng tông". */
  title?: string;
};

/** Cây còn Lồng tông, Lâm Bình · Tuyên Quang. Line icon on the 24 px grid. */
export function CayConLongTongIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây còn Lồng tông", ...props }: CayConLongTongIconProps) {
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
      <path d="M8 22V8.4"/><circle cx="8" cy="5.2" r="3.2"/><circle cx="16.6" cy="9" r="2.4"/><path d="M18.4 10.6c1 1.6 2 2.6 3.4 3M17.6 11.2c.4 1.8 1.2 3 2.4 3.8"/><path d="M2 22h20"/>
    </svg>
  );
}

export default CayConLongTongIcon;
