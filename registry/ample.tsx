// Ample logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzAyRkU5MyIvPjxwYXRoIGZpbGw9IiMxQjJGMjgiIGQ9Ik01OC4xIDMxNS42NWE1MC4zNSA1MC4zNSAwIDEgMCAxMDAuNyAwYTUwLjM1IDUwLjM1IDAgMSAwIC0xMDAuNyAwWk0xMjYgMjg0Ljc1YTgxLjI1IDgxLjI1IDAgMSAwIDE2Mi41IDBhODEuMjUgODEuMjUgMCAxIDAgLTE2Mi41IDBaTTIzNC4zNSAyNTYuM2ExMDkuNzUgMTA5Ljc1IDAgMSAwIDIxOS41IDBhMTA5Ljc1IDEwOS43NSAwIDEgMCAtMjE5LjUgMFoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==";

export type AmpleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ample, brand colour #02FE93. */
export function AmpleLogo({ size = 48, alt = "Ample", style, ...props }: AmpleLogoProps) {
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

export default AmpleLogo;
