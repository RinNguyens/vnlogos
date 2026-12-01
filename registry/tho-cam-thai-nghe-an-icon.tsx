// Thổ cẩm Thái · nà pha line icon (Con Cuông, Quế Phong, Kỳ Sơn · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamThaiNgheAnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Thái · nà pha". */
  title?: string;
};

/** Thổ cẩm Thái · nà pha, Con Cuông, Quế Phong, Kỳ Sơn · Nghệ An. Line icon on the 24 px grid. */
export function ThoCamThaiNgheAnIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Thái · nà pha", ...props }: ThoCamThaiNgheAnIconProps) {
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
      <path d="M2.4 3h19.2"/><path d="M4.6 3v1.4h14.8V3"/><path d="M4.6 4.4h14.8v13H4.6Z"/><path d="M7 8.4l1.4-1.4 1.4 1.4-1.4 1.4ZM10.6 8.4 12 7l1.4 1.4L12 9.8ZM14.2 8.4l1.4-1.4L17 8.4l-1.4 1.4ZM7 13.2l1.4-1.4 1.4 1.4-1.4 1.4ZM10.6 13.2l1.4-1.4 1.4 1.4-1.4 1.4ZM14.2 13.2l1.4-1.4 1.4 1.4-1.4 1.4Z"/><path d="M5.6 17.4v2.4M8.4 17.4v2.4M11.2 17.4v2.4M14 17.4v2.4M16.8 17.4v2.4"/>
    </svg>
  );
}

export default ThoCamThaiNgheAnIcon;
