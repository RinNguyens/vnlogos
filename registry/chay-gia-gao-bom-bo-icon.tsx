// Tiếng chày Bom Bo line icon (Bom Bo, Bù Đăng · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChayGiaGaoBomBoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tiếng chày Bom Bo". */
  title?: string;
};

/** Tiếng chày Bom Bo, Bom Bo, Bù Đăng · Đồng Nai. Line icon on the 24 px grid. */
export function ChayGiaGaoBomBoIcon({ size = 24, color, strokeWidth = 1.75, title = "Tiếng chày Bom Bo", ...props }: ChayGiaGaoBomBoIconProps) {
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
      <path d="M7 13h10c-1 2-2.5 2.5-2.5 4s1.5 2.5 2.5 4H7c1-1.5 2.5-2.5 2.5-4S8 15 7 13Z"/><path d="M10 13 6 3M14 13l4-10"/><path d="M2 21.5h20"/>
    </svg>
  );
}

export default ChayGiaGaoBomBoIcon;
