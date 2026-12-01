// Bánh cuốn canh line icon (Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhCuonCaoBangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh cuốn canh". */
  title?: string;
};

/** Bánh cuốn canh, Cao Bằng. Line icon on the 24 px grid. */
export function BanhCuonCaoBangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh cuốn canh", ...props }: BanhCuonCaoBangIconProps) {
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
      <path d="M2.6 11.4h18.8c0 4.4-4.2 7.6-9.4 7.6s-9.4-3.2-9.4-7.6Z"/><path d="M9.4 18.8l.5 2h4.2l.5-2"/><path d="M5.4 11.4c0-1.6 4-1.6 4 0M10.4 11.4c0-1.6 4-1.6 4 0"/><circle cx="17" cy="10.2" r="1.2"/><path d="M8.6 7.6c-.8-1 .8-1.6 0-2.8M12.4 7.6c-.8-1 .8-1.6 0-2.8"/>
    </svg>
  );
}

export default BanhCuonCaoBangIcon;
