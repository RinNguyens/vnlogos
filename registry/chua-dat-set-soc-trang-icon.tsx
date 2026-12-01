// Chùa Đất Sét line icon (Sóc Trăng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaDatSetSocTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Đất Sét". */
  title?: string;
};

/** Chùa Đất Sét, Sóc Trăng · Cần Thơ. Line icon on the 24 px grid. */
export function ChuaDatSetSocTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Đất Sét", ...props }: ChuaDatSetSocTrangIconProps) {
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
      <path d="M12 3 10.4 6h3.2Z"/><path d="M9.6 9h4.8M8.8 12h6.4M8 15h8M7.2 18h9.6"/><path d="M10.4 6 7.2 21h9.6L13.6 6"/><path d="M2.4 21v-9h2.4v9M19.2 21v-9h2.4v9"/><path d="M3.6 10c-.8-.8-.6-2 0-3 .6 1 .8 2.2 0 3ZM20.4 10c-.8-.8-.6-2 0-3 .6 1 .8 2.2 0 3Z"/>
    </svg>
  );
}

export default ChuaDatSetSocTrangIcon;
