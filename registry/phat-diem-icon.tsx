// Nhà thờ đá Phát Diệm line icon (Kim Sơn · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhatDiemIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ đá Phát Diệm". */
  title?: string;
};

/** Nhà thờ đá Phát Diệm, Kim Sơn · Ninh Bình mới. Line icon on the 24 px grid. */
export function PhatDiemIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ đá Phát Diệm", ...props }: PhatDiemIconProps) {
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
      <path d="M12 2v3.6M10.6 3.4h2.8"/><path d="M8.4 8.2c1.2 0 1.9-0.9 2.2-1.9h2.8c0.3 1 1 1.9 2.2 1.9Z"/><path d="M5.8 12.4c1.6 0 2.6-1.1 3.1-2.3h6.2c0.5 1.2 1.5 2.3 3.1 2.3Z"/><path d="M3 16.8c2 0 3.4-1.2 4.1-2.5h9.8c0.7 1.3 2.1 2.5 4.1 2.5Z"/><path d="M10.2 8.2v1.9M13.8 8.2v1.9M8 12.4v1.9M16 12.4v1.9"/><path d="M5.2 16.8v4h13.6v-4"/><path d="M10.5 20.8v-1.4a1.5 1.5 0 0 1 3 0v1.4"/>
    </svg>
  );
}

export default PhatDiemIcon;
