// Cành đào Tết line icon (Nhật Tân, Hà Nội · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CanhDaoTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cành đào Tết". */
  title?: string;
};

/** Cành đào Tết, Nhật Tân, Hà Nội · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function CanhDaoTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Cành đào Tết", ...props }: CanhDaoTetIconProps) {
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
      <path d="M6.8 11h3.2M7.5 11v3.2C5.6 15 4.5 16.4 4.5 18c0 .8.3 1.5.9 2h6.4c.6-.5.9-1.2.9-2 0-1.6-1.1-3-3-3.8V11"/><path d="M8.4 11C9.4 8.6 11.6 7.2 14.6 6.4L21 4.6M11.6 7.9 11 3.4M10.4 9.6c3.2.9 6.4 1.4 10 .6"/><circle cx="14" cy="6.6" r="1.6"/><circle cx="11.2" cy="4.2" r="1.4"/><circle cx="19.2" cy="5.1" r="1.5"/><circle cx="16.8" cy="10.6" r="1.6"/>
    </svg>
  );
}

export default CanhDaoTetIcon;
