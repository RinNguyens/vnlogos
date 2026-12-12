// Đàn K'lông pút line icon (Người Xơ Đăng, Ba Na · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KlongPutIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn K'lông pút". */
  title?: string;
};

/** Đàn K'lông pút, Người Xơ Đăng, Ba Na · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function KlongPutIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn K'lông pút", ...props }: KlongPutIconProps) {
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
      <path d="M8.2 10.5L16.9 3.7A2.2 .8 52 0 1 19.6 7.2L11 13.9M11 13.9L17.6 8.8A2.2 .8 52 0 1 20.3 12.2L13.7 17.4M13.7 17.4L18.2 13.8A2.2 .8 52 0 1 20.9 17.3L16.4 20.9"/><path d="M8.2 10.5A2.2 2.2 52 1 0 11 13.9A2.2 2.2 52 1 0 8.2 10.5ZM11 13.9A2.2 2.2 52 1 0 13.7 17.4A2.2 2.2 52 1 0 11 13.9ZM13.7 17.4A2.2 2.2 52 1 0 16.4 20.9A2.2 2.2 52 1 0 13.7 17.4Z"/><path d="M6.2 12.6c-.8 1.6-.6 3.6.6 5M3.2 11.8c-1.2 2.8-.8 6 1.4 8.4"/>
    </svg>
  );
}

export default KlongPutIcon;
