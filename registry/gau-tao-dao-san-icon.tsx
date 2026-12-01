// Gầu Tào line icon (Dào San · Phong Thổ cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GauTaoDaoSanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gầu Tào". */
  title?: string;
};

/** Gầu Tào, Dào San · Phong Thổ cũ · Lai Châu. Line icon on the 24 px grid. */
export function GauTaoDaoSanIcon({ size = 24, color, strokeWidth = 1.75, title = "Gầu Tào", ...props }: GauTaoDaoSanIconProps) {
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
      <path d="M12 21.4V2.6"/><path d="M12 3c2 .4 3.4 1.4 5 1-1 1.4-2.4 1.6-3.6 1.4 1.2.8 2.4 1.2 3 2.2-2-.2-3.2-1-4.4-2"/><circle cx="5" cy="13" r="2"/><path d="M3.6 14.6 2.4 17.4M5 15v3"/><circle cx="19" cy="12" r="2"/><path d="M20.4 13.6l1.2 2.8M19 14v3"/><path d="M2 21.4h20"/>
    </svg>
  );
}

export default GauTaoDaoSanIcon;
