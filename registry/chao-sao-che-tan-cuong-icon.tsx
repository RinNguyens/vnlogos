// Sao chè chảo gang line icon (Tân Cương · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChaoSaoCheTanCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sao chè chảo gang". */
  title?: string;
};

/** Sao chè chảo gang, Tân Cương · Thái Nguyên. Line icon on the 24 px grid. */
export function ChaoSaoCheTanCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Sao chè chảo gang", ...props }: ChaoSaoCheTanCuongIconProps) {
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
      <path d="M2.4 10h19.2c-.6 3-4.4 4.4-9.6 4.4S3 13 2.4 10Z"/><path d="M5 14v4.6M19 14v4.6"/><path d="M10.4 20.6c-.8-1.6.4-2.6.2-4 1.2.8 1.8 2 1.6 3 .6-.8.8-2 .4-3.2 1.6 1 2.2 2.6 1.8 4.2Z"/><path d="M2 21h20"/><path d="M9 7c-.8-1 .8-1.6 0-2.8M13 7c-.8-1 .8-1.6 0-2.8"/>
    </svg>
  );
}

export default ChaoSaoCheTanCuongIcon;
