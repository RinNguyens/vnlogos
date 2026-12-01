// Lễ đón tiếng sấm Ơ Đu line icon (Văng Môn, Tương Dương · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TiengSamODuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ đón tiếng sấm Ơ Đu". */
  title?: string;
};

/** Lễ đón tiếng sấm Ơ Đu, Văng Môn, Tương Dương · Nghệ An. Line icon on the 24 px grid. */
export function TiengSamODuIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ đón tiếng sấm Ơ Đu", ...props }: TiengSamODuIconProps) {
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
      <path d="M7.6 7.6C6 7.6 5.4 5.4 7 4.6c.2-2 2.6-2.8 4-1.6 1-1.4 3.6-.8 3.6 1.2 1.6 0 2 2.4.4 3.4Z"/><path d="M12.4 7.6l-2 3.6h2.4l-2.2 4 5-5.4h-2.4l1.6-2.2"/><path d="M2 17.4c6-1.2 14-1.2 20 0"/><path d="M3 21c1.4-.6 2.8-.6 4.2 0M15 21c1.4-.6 2.8-.6 4.2 0"/><path d="M3.6 17.2 4.6 12h4.4l1 5.2"/>
    </svg>
  );
}

export default TiengSamODuIcon;
