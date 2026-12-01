// Tắm lá thuốc Dao đỏ line icon (Tả Phìn · Sa Pa · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TamLaDaoDoTaPhinIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tắm lá thuốc Dao đỏ". */
  title?: string;
};

/** Tắm lá thuốc Dao đỏ, Tả Phìn · Sa Pa · Lào Cai. Line icon on the 24 px grid. */
export function TamLaDaoDoTaPhinIcon({ size = 24, color, strokeWidth = 1.75, title = "Tắm lá thuốc Dao đỏ", ...props }: TamLaDaoDoTaPhinIconProps) {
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
      <path d="M3.6 10.6h16.8l-1.4 9.8H5Z"/><path d="M4.2 14.6h15.6"/><path d="M9 7.6c-.8-1 .4-1.8-.2-3M12.6 7.6c-.8-1 .4-1.8-.2-3"/><path d="M16.2 10.6l3.6.2-.4 5-3-1"/><path d="M2 20.4h20"/>
    </svg>
  );
}

export default TamLaDaoDoTaPhinIcon;
