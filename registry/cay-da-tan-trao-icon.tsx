// Cây đa Tân Trào line icon (Làng Tân Lập · Tân Trào · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayDaTanTraoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây đa Tân Trào". */
  title?: string;
};

/** Cây đa Tân Trào, Làng Tân Lập · Tân Trào · Tuyên Quang. Line icon on the 24 px grid. */
export function CayDaTanTraoIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây đa Tân Trào", ...props }: CayDaTanTraoIconProps) {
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
      <path d="M4.4 12.2c-2.4-.4-2.6-3.6-.4-4.4.2-2.6 2.6-3.6 4.6-2.6 1.2-2 4.4-2.4 6-.4 2.4-.6 4.6 1 4.6 3.2 2.2.6 2.4 3.6.2 4.2Z"/><path d="M10.2 12.2c.4 3 .2 5.8-1.4 8.4h6.2c-1.6-2.6-1.8-5.4-1.4-8.4"/><path d="M6.4 12.2v4.2M17.4 12.2v5.4M19.4 12.2v3"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default CayDaTanTraoIcon;
