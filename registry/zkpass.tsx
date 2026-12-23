// zkPass logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDkxIDEwOTEiPjxkZWZzPjxzdHlsZT4uc3Qwe2ZpbGw6I2M1ZmY0YTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzNkM2QzZH08L3N0eWxlPjwvZGVmcz48cGF0aCBkPSJNMSAxaDEwODl2MTA4OUgxeiIgc3R5bGU9InN0cm9rZTojM2QzZDNkIi8+PHBhdGggZD0iTTY4NS42IDMxMi4xSDQwNS40djkzLjNoMjgwdjkzLjNoOTMuM3YtOTMuM2E5MyA5MyAwIDAgMC05My4zLTkzLjN6IiBjbGFzcz0ic3QwIi8+PHBhdGggZD0iTTQwNS40IDQwNS40aC05My4zVjc3OWg5My4zVjU5MmgyODAuMnYtOTNINDA1LjR6IiBjbGFzcz0ic3QwIi8+PC9zdmc+Cg==";

export type ZkpassLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** zkPass, brand colour #000000. */
export function ZkpassLogo({ size = 48, alt = "zkPass", style, ...props }: ZkpassLogoProps) {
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

export default ZkpassLogo;
