// HHVM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM4MiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEzMS4wMTUgMTI3LjA2NSAxMTcuMDg4LjAwMy0xMTcuMDg4IDExNS4zOTZ6Ii8+PHBhdGggZmlsbD0iIzg3ODc4NyIgZD0iTS4wMDIgMjU3LjQ4OWgxMTYuNjcyTC4wMDIgMzc1Ljk1NXpNLjAwMSAxMjAuNTgxIDEyMS45NDggMWwuMDYxIDEyMS41MDFMLjAwMSAyNDQuMTg1em0yNTYgMTIuMTUydjEyNC4zODhMMTMxLjAyIDM4MS4xODhWMjU2LjgzMnptLS4wNDQtMTQuODY0LTExNy4wODctLjAwM0wyNTUuOTU3LjcyM3oiLz48cGF0aCBmaWxsPSIjZjc4NTJmIiBkPSJtMTIxLjkwOSAyNDcuOTA4LTExMy41MTMtLjAwM0wxMjEuOTA5IDEzNC4zMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM4MiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTMxLjAxNSAxMjcuMDY1IDExNy4wODguMDAzLTExNy4wODggMTE1LjM5NnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0uMDAyIDI1Ny40ODloMTE2LjY3MkwuMDAyIDM3NS45NTV6TS4wMDEgMTIwLjU4MSAxMjEuOTQ4IDFsLjA2MSAxMjEuNTAxTC4wMDEgMjQ0LjE4NXptMjU2IDEyLjE1MnYxMjQuMzg4TDEzMS4wMiAzODEuMTg4VjI1Ni44MzJ6bS0uMDQ0LTE0Ljg2NC0xMTcuMDg3LS4wMDNMMjU1Ljk1Ny43MjN6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTIxLjkwOSAyNDcuOTA4LTExMy41MTMtLjAwM0wxMjEuOTA5IDEzNC4zMnoiLz48L3N2Zz4K\") center / contain no-repeat";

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
