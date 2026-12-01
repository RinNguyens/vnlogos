// Cầu Hàm Rồng line icon (Hàm Rồng, sông Mã · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauHamRongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Hàm Rồng". */
  title?: string;
};

/** Cầu Hàm Rồng, Hàm Rồng, sông Mã · Thanh Hoá. Line icon on the 24 px grid. */
export function CauHamRongIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Hàm Rồng", ...props }: CauHamRongIconProps) {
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
      <path d="M2.6 11.6h18.8"/><path d="M3 11.6 4.4 7.6h6l1.4 4M12.2 11.6l1.4-4h6l1.4 4"/><path d="M4.4 7.6l1.6 4 1.4-4 1.6 4 1.4-4M13.6 7.6l1.6 4 1.4-4 1.6 4 1.4-4"/><path d="M11.8 11.6V16"/><path d="M2 16h20"/><path d="M4.6 19.6h4.4M13.6 19.6h5"/>
    </svg>
  );
}

export default CauHamRongIcon;
