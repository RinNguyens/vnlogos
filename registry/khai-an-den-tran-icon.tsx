// Khai ấn đền Trần line icon (Thành Nam · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhaiAnDenTranIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khai ấn đền Trần". */
  title?: string;
};

/** Khai ấn đền Trần, Thành Nam · Ninh Bình mới. Line icon on the 24 px grid. */
export function KhaiAnDenTranIcon({ size = 24, color, strokeWidth = 1.75, title = "Khai ấn đền Trần", ...props }: KhaiAnDenTranIconProps) {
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
      <rect x="2.8" y="9.6" width="10.4" height="10.4" rx=".6"/><path d="M5.4 17.4v-5.2h5.2v5.2H7.8v-2.6h1"/><path d="M14 8.2 17.5 6.8 21 8.2 17.5 9.6Z"/><path d="M14 8.2v3.4l3.5 1.4 3.5-1.4V8.2M17.5 9.6V13"/><path d="M16 7.2c-.3-2 3.3-2.2 3 0"/>
    </svg>
  );
}

export default KhaiAnDenTranIcon;
