// Núi Mắt Thần line icon (Gần hồ Nặm Trá · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiMatThanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi Mắt Thần". */
  title?: string;
};

/** Núi Mắt Thần, Gần hồ Nặm Trá · Cao Bằng. Line icon on the 24 px grid. */
export function NuiMatThanIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi Mắt Thần", ...props }: NuiMatThanIconProps) {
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
      <path d="M2.6 17.6c.6-4.8 1.8-9.4 4-12 1.8-2 3.6-2.4 5.4-1.6 1.6.8 2.4 2.4 3.6 2.6 1.8.4 3 1.6 3.8 3.4.8 2.2 1.6 5 2 7.6"/><path d="M8.6 9.6c0-1.2 1.4-2 3-2s2.8.8 2.8 2-1.2 2-2.8 2-3-.8-3-2Z"/><path d="M2 17.6h20"/><path d="M5.4 20.6h5M14 20.6h4.6"/>
    </svg>
  );
}

export default NuiMatThanIcon;
