// Cột cờ Lũng Cú line icon (Núi Rồng · Lũng Cú · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CotCoLungCuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cột cờ Lũng Cú". */
  title?: string;
};

/** Cột cờ Lũng Cú, Núi Rồng · Lũng Cú · Tuyên Quang. Line icon on the 24 px grid. */
export function CotCoLungCuIcon({ size = 24, color, strokeWidth = 1.75, title = "Cột cờ Lũng Cú", ...props }: CotCoLungCuIconProps) {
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
      <path d="M2 21h20"/><path d="M7.6 21v-3.8h8.8V21"/><path d="M9.6 17.2l.4-6.8h4l.4 6.8"/><path d="M8.6 10.4h6.8V8.6H8.6Z"/><path d="M12 8.6V2"/><path d="M12 2.4c2.2-.6 3.6.8 6 0v4.2c-2.4.8-3.8-.6-6 0"/>
    </svg>
  );
}

export default CotCoLungCuIcon;
