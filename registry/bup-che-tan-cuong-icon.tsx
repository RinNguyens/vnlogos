// Chè Tân Cương line icon (Tân Cương · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BupCheTanCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chè Tân Cương". */
  title?: string;
};

/** Chè Tân Cương, Tân Cương · Thái Nguyên. Line icon on the 24 px grid. */
export function BupCheTanCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Chè Tân Cương", ...props }: BupCheTanCuongIconProps) {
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
      <path d="M12 22V9"/><path d="M12 9c-1.4-2.4-1-5 .8-7 1.2 2.2 1 4.8-.8 7Z"/><path d="M12 13.6c-2.2-2.4-5-3-7.6-2.2 1.4 2.6 4.4 3.4 7.6 2.2Z"/><path d="M12 17.4c2.2-2.6 5-3.2 7.8-2.4-1.4 2.8-4.6 3.6-7.8 2.4Z"/>
    </svg>
  );
}

export default BupCheTanCuongIcon;
