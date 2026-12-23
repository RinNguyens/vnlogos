// Caldera logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNDAgMjQwIj48ZyBmaWxsPSJub25lIj48ZyBjbGlwLXBhdGg9InVybCgjY2FsZGVyYS1hKSI+PHJlY3Qgd2lkdGg9IjI0MCIgaGVpZ2h0PSIyNDAiIGZpbGw9IiNmYzUwMDAiIHJ4PSI2MCIvPjxyZWN0IHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjZmM1MDAwIiByeD0iNjAiLz48cGF0aCBmaWxsPSIjMDcwNjA3IiBkPSJNNDkuNSAxMzIuMmEyNTIgMjUyIDAgMCAwIDM3LjEtNTBjMi40LTQuMiA2LjctNi45IDExLjYtNi45aDQzLjZjNC45IDAgOS4yIDIuNyAxMS42IDYuOWEyNTMgMjUzIDAgMCAwIDM3LjEgNTAgMTMuMiAxMy4yIDAgMCAxLTkuNCAyMi41SDU4LjljLTExLjcgMC0xNy42LTE0LTkuNC0yMi41Ii8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iY2FsZGVyYS1hIj48cmVjdCB3aWR0aD0iMjQwIiBoZWlnaHQ9IjI0MCIgZmlsbD0iI2ZmZiIgcng9IjYwIi8+PC9jbGlwUGF0aD48L2RlZnM+PC9nPjwvc3ZnPgo=";

export type CalderaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Caldera, brand colour #FC5000. */
export function CalderaLogo({ size = 48, alt = "Caldera", style, ...props }: CalderaLogoProps) {
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default CalderaLogo;
