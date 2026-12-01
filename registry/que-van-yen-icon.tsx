// Quế Văn Yên line icon (Văn Yên · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type QueVanYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Quế Văn Yên". */
  title?: string;
};

/** Quế Văn Yên, Văn Yên · Lào Cai. Line icon on the 24 px grid. */
export function QueVanYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Quế Văn Yên", ...props }: QueVanYenIconProps) {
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
      <path d="M3 17.6 17.6 9.6M3.6 20.6 19 12.2M5.6 21.6 20.4 14.6"/><path d="M8.6 14.2l2.2 4.4"/><path d="M14.6 6.2c1.4-2.4 3.6-3.6 6-3.6-.6 2.4-2.4 4-5 4.6"/>
    </svg>
  );
}

export default QueVanYenIcon;
