// Thịt trâu gác bếp line icon (gian bếp nhà sàn Thái · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThitTrauGacBepSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thịt trâu gác bếp". */
  title?: string;
};

/** Thịt trâu gác bếp, gian bếp nhà sàn Thái · Sơn La. Line icon on the 24 px grid. */
export function ThitTrauGacBepSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Thịt trâu gác bếp", ...props }: ThitTrauGacBepSonLaIconProps) {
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
      <path d="M2 3.6h20"/><path d="M6 3.6c-.4 3 .4 6-.2 9M10 3.6c-.4 3.4.4 6.6-.2 10M14 3.6c-.4 3 .4 6-.2 9M18 3.6c-.4 3.4.4 6.6-.2 10"/><path d="M7 21c1.4-1.6 3-1.6 5 0 2-1.6 3.6-1.6 5 0"/>
    </svg>
  );
}

export default ThitTrauGacBepSonLaIcon;
