// Groq logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjEgLTAuMjUgMzMuMjggMzMuMjgiPjx0aXRsZT5Hcm9xPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjZ3JvcS1hKSI+PHBhdGggZmlsbD0iI0Y0M0UwMSIgZD0iTS41NC4zOWgzMnYzMmgtMzJ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE4LjQ0NSA0LjQwNi05LjQ2OCAxMy43NCA3LjM0MS42NjUtMS42OSA5LjU3OCA5LjQ2OS0xMy43NC03LjM0Mi0uNjY0IDEuNjktOS41NzlaIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iZ3JvcS1hIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLjU0LjM5aDMydjMyaC0zMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4=";

export type GroqLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Groq, brand colour #F43E01. */
export function GroqLogo({ size = 48, alt = "Groq", style, ...props }: GroqLogoProps) {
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

export default GroqLogo;
