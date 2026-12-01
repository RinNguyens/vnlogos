// Hồ Ba Bể line icon (Ba Bể · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoBaBeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Ba Bể". */
  title?: string;
};

/** Hồ Ba Bể, Ba Bể · Thái Nguyên. Line icon on the 24 px grid. */
export function HoBaBeIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Ba Bể", ...props }: HoBaBeIconProps) {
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
      <path d="M2 12.4c1.4-4.6 3.2-7.2 5-7.2s3.2 2.6 4.4 7.2"/><path d="M15.6 12.4c.8-2.2 1.8-3.4 2.8-3.4s2 1.2 2.8 3.4"/><path d="M2 12.4h20"/><path d="M13.4 16.4c.6-1.4 1.6-2 2.6-2s2 .6 2.6 2Z"/><path d="M3.4 16.4h5M5 19.6h6M13 20.4h6"/>
    </svg>
  );
}

export default HoBaBeIcon;
