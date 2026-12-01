// Hành tím Vĩnh Châu line icon (Vĩnh Châu · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HanhTimVinhChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hành tím Vĩnh Châu". */
  title?: string;
};

/** Hành tím Vĩnh Châu, Vĩnh Châu · Cần Thơ. Line icon on the 24 px grid. */
export function HanhTimVinhChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Hành tím Vĩnh Châu", ...props }: HanhTimVinhChauIconProps) {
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
      <path d="M12 8c-1 2-5 3.4-5 7.4 0 2.6 2.2 4.6 5 4.6s5-2 5-4.6C17 11.4 13 10 12 8Z"/><path d="M12 8V2M12 7 9 3M12 7l3-4"/><path d="M10 20l-.8 2M14 20l.8 2"/>
    </svg>
  );
}

export default HanhTimVinhChauIcon;
