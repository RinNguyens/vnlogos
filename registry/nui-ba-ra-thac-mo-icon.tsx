// Núi Bà Rá – Thác Mơ line icon (Phước Long · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiBaRaThacMoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi Bà Rá – Thác Mơ". */
  title?: string;
};

/** Núi Bà Rá – Thác Mơ, Phước Long · Đồng Nai. Line icon on the 24 px grid. */
export function NuiBaRaThacMoIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi Bà Rá – Thác Mơ", ...props }: NuiBaRaThacMoIconProps) {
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
      <path d="M4 15 12 4l8 11"/><path d="M2 15h20"/><path d="M5 18h5M14 18h5M8 21h8"/>
    </svg>
  );
}

export default NuiBaRaThacMoIcon;
