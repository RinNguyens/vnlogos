// HHVM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM4MiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEzMSAxMjdoMTE3LjFsLTExNyAxMTUuNXoiLz48cGF0aCBmaWxsPSIjODc4Nzg3IiBkPSJNMCAyNTcuNWgxMTYuN0wwIDM3NnptMC0xMzdMMTIyIDF2MTIxLjVMMCAyNDQuMnptMjU2IDEyLjJ2MTI0LjRsLTEyNSAxMjRWMjU2Ljl6bTAtMTQuOEgxMzguOUwyNTUuOS43eiIvPjxwYXRoIGZpbGw9IiNmNzg1MmYiIGQ9Im0xMjIgMjQ4LTExMy42LS4xIDExMy41LTExMy42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM4MiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTMxIDEyN2gxMTcuMWwtMTE3IDExNS41ek0wIDI1Ny41aDExNi43TDAgMzc2em0wLTEzN0wxMjIgMXYxMjEuNUwwIDI0NC4yem0yNTYgMTIuMnYxMjQuNGwtMTI1IDEyNFYyNTYuOXptMC0xNC44SDEzOC45TDI1NS45Ljd6TTEyMiAyNDhsLTExMy42LS4xIDExMy41LTExMy42eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HhvmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HHVM, brand colour #878787. */
export function HhvmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HHVM", style, ...props }: HhvmLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default HhvmLogo;
