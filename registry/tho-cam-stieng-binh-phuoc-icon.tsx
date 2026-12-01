// Thổ cẩm S'tiêng line icon (Bù Đăng, Bù Gia Mập · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamStiengBinhPhuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm S'tiêng". */
  title?: string;
};

/** Thổ cẩm S'tiêng, Bù Đăng, Bù Gia Mập · Đồng Nai. Line icon on the 24 px grid. */
export function ThoCamStiengBinhPhuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm S'tiêng", ...props }: ThoCamStiengBinhPhuocIconProps) {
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
      <path d="M5 3.5h14M5 18.5h14"/><path d="M6 3.5v15M18 3.5v15"/><path d="M6 7h12M6 15h12"/><path d="M8.5 11 10 9.5 11.5 11 10 12.5ZM12.5 11 14 9.5 15.5 11 14 12.5Z"/><path d="M6 18.5c1 2 11 2 12 0"/>
    </svg>
  );
}

export default ThoCamStiengBinhPhuocIcon;
