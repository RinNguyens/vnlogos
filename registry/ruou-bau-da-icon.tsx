// Rượu Bàu Đá line icon (An Nhơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RuouBauDaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rượu Bàu Đá". */
  title?: string;
};

/** Rượu Bàu Đá, An Nhơn · Gia Lai. Line icon on the 24 px grid. */
export function RuouBauDaIcon({ size = 24, color, strokeWidth = 1.75, title = "Rượu Bàu Đá", ...props }: RuouBauDaIconProps) {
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
      <path d="M6 5h6c0 .8-.4 1.4-.8 1.8 2.8 1 4 3.4 3.8 6-.2 3-2.4 4.6-6 4.6S3.2 15.8 3 12.8c-.2-2.6 1-5 3.8-6C6.4 6.4 6 5.8 6 5Z"/><path d="M5.4 3.4h7.2"/><path d="M18.6 21c-1.4 0-2.2-.8-2.2-2 0-1 .6-1.8 1.4-2.2V11h1.8v5.8c.8.4 1.4 1.2 1.4 2.2 0 1.2-.8 2-2.4 2Z"/><path d="M2 21h13"/>
    </svg>
  );
}

export default RuouBauDaIcon;
