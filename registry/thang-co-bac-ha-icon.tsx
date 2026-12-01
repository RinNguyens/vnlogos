// Thắng cố chợ phiên line icon (chợ Bắc Hà · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThangCoBacHaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thắng cố chợ phiên". */
  title?: string;
};

/** Thắng cố chợ phiên, chợ Bắc Hà · Lào Cai. Line icon on the 24 px grid. */
export function ThangCoBacHaIcon({ size = 24, color, strokeWidth = 1.75, title = "Thắng cố chợ phiên", ...props }: ThangCoBacHaIconProps) {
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
      <path d="M2.6 9.4c0 5 4.2 8 9.4 8s9.4-3 9.4-8"/><path d="M2 9.4h20"/><path d="M8 6.4c-.8-1 .4-1.8-.2-3M12 6.4c-.8-1 .4-1.8-.2-3M16 6.4c-.8-1 .4-1.8-.2-3"/><path d="M6.4 21c.4-1.6 1.4-2.2 2.4-2.2s2 .6 2.4 2.2M12.8 21c.4-1.6 1.4-2.2 2.4-2.2s2 .6 2.4 2.2"/>
    </svg>
  );
}

export default ThangCoBacHaIcon;
