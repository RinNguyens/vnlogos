// Dê mẹ và dê con line icon (Dê cỏ Việt Nam · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeMeDeConIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dê mẹ và dê con". */
  title?: string;
};

/** Dê mẹ và dê con, Dê cỏ Việt Nam · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function DeMeDeConIcon({ size = 24, color, strokeWidth = 1.75, title = "Dê mẹ và dê con", ...props }: DeMeDeConIconProps) {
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
      <path d="M2 20h20"/><path d="M12.4 13.2 L12.2 20 L13.5 20 L13.8 16.5 L17.7 16.5 L17.9 20 L19.1 20 L19.9 16.2 C20.4 15.6 20.7 14.5 20.7 13 C20.7 12.4 20.3 12.1 19.7 12.1 L14.8 12.1 L13.4 9.8 C13 9.2 12.4 9.1 11.8 9.4 L9.5 11.3 C9.2 11.6 9.3 12.2 9.8 12.2 L11.6 11.9Z"/><path d="M12.7 9.4 C12.5 7.7 13.9 6.8 15.4 7.1 C16.3 7.2 16.9 8 16.8 8.9"/><path d="M10.1 12.4 L10.4 14.5"/><path d="M20.6 12.4 L21.5 11.2"/><path d="M3.6 14.7 L3.6 20 L4.5 20 L4.6 17.5 L7.4 17.5 L7.5 20 L8.5 20 L8.6 17 C9 16.5 9.1 15.8 9 15 C8.8 14.6 8.6 14.5 8.2 14.5 L5.4 14.5 L4.8 12.8 C4.5 12.3 4 12.2 3.7 12.4 L2.2 13.8 C2 14 2.1 14.5 2.5 14.5Z"/>
    </svg>
  );
}

export default DeMeDeConIcon;
