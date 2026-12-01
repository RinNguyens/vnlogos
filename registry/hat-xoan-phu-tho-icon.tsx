// Hát Xoan line icon (Kim Đức, Phượng Lâu, Vân Phú (Việt Trì) · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HatXoanPhuThoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hát Xoan". */
  title?: string;
};

/** Hát Xoan, Kim Đức, Phượng Lâu, Vân Phú (Việt Trì) · Phú Thọ mới. Line icon on the 24 px grid. */
export function HatXoanPhuThoIcon({ size = 24, color, strokeWidth = 1.75, title = "Hát Xoan", ...props }: HatXoanPhuThoIconProps) {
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
      <circle cx="8" cy="5.6" r="2"/><path d="M6 5c1.2-1.2 2.8-1.2 4 0"/><path d="M6.4 9h3.2l2 11.4H4.4Z"/><path d="M9.8 10.2l3.4 1.8"/><path d="M13.2 10.6l.4 2.4"/><ellipse cx="18" cy="12" rx="2" ry="3"/><path d="M17 15l-1.6 5.4M19 15l1.6 5.4"/>
    </svg>
  );
}

export default HatXoanPhuThoIcon;
