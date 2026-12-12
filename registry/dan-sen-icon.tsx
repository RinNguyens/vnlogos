// Đàn sến line icon (Đờn ca tài tử, cải lương · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanSenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn sến". */
  title?: string;
};

/** Đàn sến, Đờn ca tài tử, cải lương · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function DanSenIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn sến", ...props }: DanSenIconProps) {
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
      <path d="M12.2 12.4A1.8 1.8 0 1 1 15.2 11.6A1.8 1.8 0 1 1 17.4 13.8A1.8 1.8 0 1 1 16.6 16.8A1.8 1.8 0 1 1 13.6 17.6A1.8 1.8 0 1 1 11.4 15.4A1.8 1.8 0 1 1 12.2 12.4Z"/><path d="M12.2 12.4L5.5 5.7"/><path d="M5.5 5.7C4.4 4.6 4.6 3.1 5.7 3.1S6.8 4.1 6 4.6"/><path d="M4.6 8.5L6 6.2M9 5.8L6.9 7.1"/><path d="M9 10.7L10.5 9.2M6.8 8.6L8.4 7"/><path d="M15.2 17.5L17.3 15.4"/>
    </svg>
  );
}

export default DanSenIcon;
