// Ca Huế trên sông Hương line icon (Sông Hương · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaHueSongHuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ca Huế trên sông Hương". */
  title?: string;
};

/** Ca Huế trên sông Hương, Sông Hương · Huế. Line icon on the 24 px grid. */
export function CaHueSongHuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Ca Huế trên sông Hương", ...props }: CaHueSongHuongIconProps) {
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
      <path d="M9 12a5 5 0 1 0 0 10a5 5 0 0 0 0-10Z"/><path d="M12 13.4L20 4"/><path d="M19 3l2 2"/><path d="M14.4 12.6l1.4 1.2M16.2 10.6l1.4 1.2"/><path d="M4 2v3"/><path d="M2.4 7a1.6 2 0 1 0 3.2 0a1.6 2 0 0 0-3.2 0"/>
    </svg>
  );
}

export default CaHueSongHuongIcon;
