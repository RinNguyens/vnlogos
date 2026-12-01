// Ném còn line icon (hội xuân các bản Thái, Mường · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NemConSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ném còn". */
  title?: string;
};

/** Ném còn, hội xuân các bản Thái, Mường · Sơn La. Line icon on the 24 px grid. */
export function NemConSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Ném còn", ...props }: NemConSonLaIconProps) {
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
      <path d="M18.4 21V8"/><circle cx="18.4" cy="5.2" r="2.8"/><circle cx="9" cy="12.6" r="2.6"/><path d="M7 14.6 3 20M8.6 15.2 6 21"/><path d="M11.4 11c1.6-1.4 3-2.4 4.2-3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NemConSonLaIcon;
