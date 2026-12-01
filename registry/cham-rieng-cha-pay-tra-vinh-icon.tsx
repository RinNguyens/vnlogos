// Chầm riêng chà pây line icon (Tân Hiệp · Trà Cú · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChamRiengChaPayTraVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chầm riêng chà pây". */
  title?: string;
};

/** Chầm riêng chà pây, Tân Hiệp · Trà Cú · Vĩnh Long. Line icon on the 24 px grid. */
export function ChamRiengChaPayTraVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chầm riêng chà pây", ...props }: ChamRiengChaPayTraVinhIconProps) {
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
      <path d="M9 16 20 3"/><path d="M20 3c.4-1 1.6-1.2 2-.6"/><path d="M9.6 17c-2.4 1-5 0-5.6-2.4-.6-2.4.8-5 3.2-6.2.4 1.6 1.6 2.6 3.4 3 .4 2.6-.2 4.6-1 5.6Z"/><path d="M4 15.4l-2 2.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ChamRiengChaPayTraVinhIcon;
