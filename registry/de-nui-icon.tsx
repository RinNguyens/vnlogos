// Dê núi line icon (Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeNuiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dê núi". */
  title?: string;
};

/** Dê núi, Ninh Bình mới. Line icon on the 24 px grid. */
export function DeNuiIcon({ size = 24, color, strokeWidth = 1.75, title = "Dê núi", ...props }: DeNuiIconProps) {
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
      <path d="M4.4 20.5c1.6-3 4.2-4.4 7.6-4.4s6 1.4 7.6 4.4"/><path d="M2.5 20.5h19"/><path d="M6.6 10.6c0-1.6 2-2.4 5-2.4h3.6c1.1 0 1.6.9 1.4 1.9-.2 1.4-1.8 2.1-4.8 2.1H8.6c-1.2 0-2-.6-2-1.6Z"/><path d="M8.4 12.2v3.6M10.4 12.2v3.6M13.4 12.2v3.6M15.2 11.8v4"/><path d="M15.2 8.6l1.6-3 2.5-.5.9 1.9-1.8.4"/><path d="M17.2 5.4c-.6-1.6-2-2.4-3.4-2"/><path d="M19.4 7.2l-.2 1.4"/><path d="M6.6 9.4 5.4 8.2"/>
    </svg>
  );
}

export default DeNuiIcon;
