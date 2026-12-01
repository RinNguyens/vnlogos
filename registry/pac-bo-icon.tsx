// Pác Bó · suối Lê-nin line icon (Trường Hà · Hà Quảng cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PacBoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Pác Bó · suối Lê-nin". */
  title?: string;
};

/** Pác Bó · suối Lê-nin, Trường Hà · Hà Quảng cũ · Cao Bằng. Line icon on the 24 px grid. */
export function PacBoIcon({ size = 24, color, strokeWidth = 1.75, title = "Pác Bó · suối Lê-nin", ...props }: PacBoIconProps) {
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
      <path d="M9.6 12.4c.6-4.6 2.4-8.6 4.8-8.6 2.2 0 4 4 4.8 8.6"/><path d="M2 12.4h20"/><path d="M3.4 12.4v-1.6a1.8 1.8 0 0 1 3.6 0v1.6"/><path d="M5.6 12.4c2.4 1.6 6 1.2 6.6 3.4.4 1.8-1.8 2.8-1.2 5"/><path d="M9.8 12.4c2.6 1 5.6 1 6.2 3.4.4 2-1.4 2.8-1 4.8"/><path d="M17.4 16.4h3.6M18.2 16.4v2.4M20.2 16.4v2.4"/>
    </svg>
  );
}

export default PacBoIcon;
