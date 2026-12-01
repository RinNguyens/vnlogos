// Nhà thờ đá Sa Pa line icon (trung tâm Sa Pa · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaThoDaSaPaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ đá Sa Pa". */
  title?: string;
};

/** Nhà thờ đá Sa Pa, trung tâm Sa Pa · Lào Cai. Line icon on the 24 px grid. */
export function NhaThoDaSaPaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ đá Sa Pa", ...props }: NhaThoDaSaPaIconProps) {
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
      <path d="M8.8 21V10.4L12 3.6l3.2 6.8V21"/><path d="M12 3.6V1.4"/><path d="M8.8 12.4 3.4 15.6V21M15.2 12.4l5.4 3.2V21"/><path d="M10.6 21v-3a1.4 1.4 0 0 1 2.8 0v3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NhaThoDaSaPaIcon;
