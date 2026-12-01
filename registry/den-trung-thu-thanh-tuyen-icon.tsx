// Đèn Trung thu Thành Tuyên line icon (TP Tuyên Quang cũ · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenTrungThuThanhTuyenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đèn Trung thu Thành Tuyên". */
  title?: string;
};

/** Đèn Trung thu Thành Tuyên, TP Tuyên Quang cũ · Tuyên Quang. Line icon on the 24 px grid. */
export function DenTrungThuThanhTuyenIcon({ size = 24, color, strokeWidth = 1.75, title = "Đèn Trung thu Thành Tuyên", ...props }: DenTrungThuThanhTuyenIconProps) {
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
      <path d="M2.6 11c1.2-3.4 5.4-4.6 9-3.6 1.6.4 2.8 1.4 3.4 2.6l3.8-3.2v8.6L15 12.8c-1.4 2-5.6 3-9 2-1.8-.6-3-2-3.4-3.8Z"/><circle cx="5.6" cy="10.4" r=".7" fill="currentColor"/><path d="M9.4 8.8c-.6 1.4-.6 2.8 0 4.2"/><path d="M2.6 17.6h17"/><circle cx="6" cy="19.8" r="1.4"/><circle cx="16.4" cy="19.8" r="1.4"/>
    </svg>
  );
}

export default DenTrungThuThanhTuyenIcon;
