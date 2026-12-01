// Cầu Trường Tiền line icon (Sông Hương · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauTruongTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Trường Tiền". */
  title?: string;
};

/** Cầu Trường Tiền, Sông Hương · Huế. Line icon on the 24 px grid. */
export function CauTruongTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Trường Tiền", ...props }: CauTruongTienIconProps) {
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
      <path d="M2 15h20"/><path d="M2 17.4h20"/><path d="M2 15c.5-3.2 2.8-3.2 3.3-3.2s2.8 0 3.3 3.2"/><path d="M8.6 15c.5-3.2 2.8-3.2 3.4-3.2s2.8 0 3.4 3.2"/><path d="M15.4 15c.5-3.2 2.8-3.2 3.3-3.2s2.8 0 3.3 3.2"/><path d="M5.3 17.4v2.6M12 17.4v2.6M18.7 17.4v2.6"/>
    </svg>
  );
}

export default CauTruongTienIcon;
