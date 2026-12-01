// Cam sành Hàm Yên line icon (Hàm Yên · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CamSanhHamYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cam sành Hàm Yên". */
  title?: string;
};

/** Cam sành Hàm Yên, Hàm Yên · Tuyên Quang. Line icon on the 24 px grid. */
export function CamSanhHamYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Cam sành Hàm Yên", ...props }: CamSanhHamYenIconProps) {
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
      <path d="M9.6 7.6c-3.8-.2-6.4 2.2-6.2 5.6.2 3.4 2.6 5.4 5.8 5.4s5.8-2 6-5.4c.2-3.4-2-5.8-5.6-5.6Z"/><path d="M9.4 7.6c-.2-1.4.2-2.6 1.2-3.4"/><path d="M10.4 4.6c1.6-2 4.6-2.2 6-1-1.4 1.8-4.2 2.4-6 1Z"/><path d="M13.6 16.8h8.4a4.2 4.2 0 0 1-8.4 0Z"/><path d="M17.8 16.8v3.6M17.8 16.8l-2.6 2.4M17.8 16.8l2.6 2.4"/>
    </svg>
  );
}

export default CamSanhHamYenIcon;
