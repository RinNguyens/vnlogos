// Hoa tam giác mạch line icon (Cao nguyên đá · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TamGiacMachHaGiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoa tam giác mạch". */
  title?: string;
};

/** Hoa tam giác mạch, Cao nguyên đá · Tuyên Quang. Line icon on the 24 px grid. */
export function TamGiacMachHaGiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoa tam giác mạch", ...props }: TamGiacMachHaGiangIconProps) {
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
      <path d="M12.6 21.4c-.2-4.6-.8-8.4-2-11.6"/><path d="M12.2 15c1.6-1.8 2.8-4 3.4-6.2"/><path d="M12.4 17.6 6.4 19.2l1.8-3.6Z"/><circle cx="10" cy="7.6" r="1.4"/><circle cx="8" cy="5.6" r="1.4"/><circle cx="10.8" cy="4.4" r="1.4"/><circle cx="16" cy="6.8" r="1.4"/><circle cx="17.4" cy="4.4" r="1.4"/>
    </svg>
  );
}

export default TamGiacMachHaGiangIcon;
