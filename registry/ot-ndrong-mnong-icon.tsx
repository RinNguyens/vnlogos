// Sử thi Ot N'drong line icon (Đắk Song · Krông Nô · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type OtNdrongMnongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sử thi Ot N'drong". */
  title?: string;
};

/** Sử thi Ot N'drong, Đắk Song · Krông Nô · Lâm Đồng. Line icon on the 24 px grid. */
export function OtNdrongMnongIcon({ size = 24, color, strokeWidth = 1.75, title = "Sử thi Ot N'drong", ...props }: OtNdrongMnongIconProps) {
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
      <path d="M3 10L12 3l9 7"/><path d="M5 9v12h14V9"/><path d="M9.6 21v-5h4.8v5"/><path d="M12 19.6c-.8-.8-.8-1.8 0-2.6.8.8.8 1.8 0 2.6Z"/><path d="M20 3.4a2.4 2.4 0 1 0 1.6 3.6"/>
    </svg>
  );
}

export default OtNdrongMnongIcon;
