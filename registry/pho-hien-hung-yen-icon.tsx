// Thương cảng Phố Hiến line icon (Phố Hiến · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhoHienHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thương cảng Phố Hiến". */
  title?: string;
};

/** Thương cảng Phố Hiến, Phố Hiến · Hưng Yên. Line icon on the 24 px grid. */
export function PhoHienHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Thương cảng Phố Hiến", ...props }: PhoHienHungYenIconProps) {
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
      <path d="M4 14.8h16.4l-2 3.4H6Z"/><path d="M9 14.8V4.8M15 14.8V2"/><path d="M5.6 5.4h6.8l0.4 4H5.2Z"/><path d="M12 3h6l0.4 4.6h-6.8Z"/><path d="M15 2l3 0.9-3 0.9"/><path d="M3 21c1.5-0.8 3-0.8 4.5 0s3 0.8 4.5 0 3-0.8 4.5 0 3 0.8 4.5 0"/>
    </svg>
  );
}

export default PhoHienHungYenIcon;
