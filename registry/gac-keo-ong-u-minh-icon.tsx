// Gác kèo ong U Minh line icon (U Minh · Trần Văn Thời · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GacKeoOngUMinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gác kèo ong U Minh". */
  title?: string;
};

/** Gác kèo ong U Minh, U Minh · Trần Văn Thời · Cà Mau. Line icon on the 24 px grid. */
export function GacKeoOngUMinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Gác kèo ong U Minh", ...props }: GacKeoOngUMinhIconProps) {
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
      <path d="M2 12 22 5"/><path d="M4 11v10M20 6v15"/><path d="M7.6 10.4 16.4 7.2c.6 4.4-1.6 7.8-5 7.6-2.4-.2-3.8-2-3.8-4.4Z"/><path d="M2 21h20"/>
    </svg>
  );
}

export default GacKeoOngUMinhIcon;
