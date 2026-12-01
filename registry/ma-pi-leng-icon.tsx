// Mã Pì Lèng · sông Nho Quế line icon (Đồng Văn – Mèo Vạc · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MaPiLengIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mã Pì Lèng · sông Nho Quế". */
  title?: string;
};

/** Mã Pì Lèng · sông Nho Quế, Đồng Văn – Mèo Vạc · Tuyên Quang. Line icon on the 24 px grid. */
export function MaPiLengIcon({ size = 24, color, strokeWidth = 1.75, title = "Mã Pì Lèng · sông Nho Quế", ...props }: MaPiLengIconProps) {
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
      <path d="M2 6c3.2 0 5.6 3 6.6 7.4S9.8 19 10 21"/><path d="M22 7c-3 .4-5.4 3.4-6.4 7.4S14.4 19 14.2 21"/><path d="M11.8 12.8c1 1-.6 2 0 3.4.6 1.4-.4 2.4-.2 4.8"/><path d="M2.6 9.8c1.6 0 2.4 1 1.6 2.2s.6 2.2 2.2 2.2"/>
    </svg>
  );
}

export default MaPiLengIcon;
