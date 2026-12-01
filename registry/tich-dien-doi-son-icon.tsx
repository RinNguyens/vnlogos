// Tịch điền Đọi Sơn line icon (Duy Tiên · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TichDienDoiSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tịch điền Đọi Sơn". */
  title?: string;
};

/** Tịch điền Đọi Sơn, Duy Tiên · Ninh Bình mới. Line icon on the 24 px grid. */
export function TichDienDoiSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Tịch điền Đọi Sơn", ...props }: TichDienDoiSonIconProps) {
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
      <path d="M5 10.6c.5-1.8 2.5-2.4 4.5-2 2-.4 4 0 5 1.4.7 1.2.3 3-.9 3.6-2 .8-5.4.8-7 0-1.2-.6-1.8-1.8-1.6-3Z"/><path d="M5.2 10.4c-1-.4-2.2 0-2.6 1.2-.2 1 .6 1.6 1.6 1.2l1.2-.8"/><path d="M2.2 8.4c.4 1.8 3.2 2 4.2.2"/><path d="M6.8 13.8v2.8M8.6 14.2v2.4M11.4 14.2v2.4M13.2 13.8v2.8"/><path d="M14.6 11.4l3.8 2.6 1 3M18.4 14l2.2-3"/><path d="M2 17h20"/><path d="M4 20h5M13 20h6"/>
    </svg>
  );
}

export default TichDienDoiSonIcon;
