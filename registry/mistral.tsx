// Mistral AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPk1pc3RyYWwgQUk8L3RpdGxlPjxwYXRoIGQ9Ik0xODYuMTgyIDBoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNmN2QwNDYiIGQ9Ik0yMDkuNDU1IDBIMjU2djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGQ9Ik0wIDBoNDYuNTQ1djQ2LjU0NUgwem0wIDQ2LjU0NWg0Ni41NDVWOTMuMDlIMHptMCA0Ni41NDZoNDYuNTQ1djQ2LjU0NUgwem0wIDQ2LjU0NWg0Ni41NDV2NDYuNTQ1SDB6bTAgNDYuNTQ2aDQ2LjU0NXY0Ni41NDVIMHoiLz48cGF0aCBmaWxsPSIjZjdkMDQ2IiBkPSJNMjMuMjczIDBoNDYuNTQ1djQ2LjU0NUgyMy4yNzN6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTIwOS40NTUgNDYuNTQ1SDI1NlY5My4wOWgtNDYuNTQ1em0tMTg2LjE4MiAwaDQ2LjU0NVY5My4wOUgyMy4yNzN6Ii8+PHBhdGggZD0iTTEzOS42MzYgNDYuNTQ1aDQ2LjU0NVY5My4wOWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNmMmE3M2IiIGQ9Ik0xNjIuOTA5IDQ2LjU0NWg0Ni41NDVWOTMuMDloLTQ2LjU0NXptLTkzLjA5MSAwaDQ2LjU0NVY5My4wOUg2OS44MTh6Ii8+PHBhdGggZmlsbD0iI2VlNzkyZiIgZD0iTTExNi4zNjQgOTMuMDkxaDQ2LjU0NXY0Ni41NDVoLTQ2LjU0NXptNDYuNTQ1IDBoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1em0tOTMuMDkxIDBoNDYuNTQ1djQ2LjU0NUg2OS44MTh6Ii8+PHBhdGggZD0iTTkzLjA5MSAxMzkuNjM2aDQ2LjU0NXY0Ni41NDVIOTMuMDkxeiIvPjxwYXRoIGZpbGw9IiNlYjU4MjkiIGQ9Ik0xMTYuMzY0IDEzOS42MzZoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNlZTc5MmYiIGQ9Ik0yMDkuNDU1IDkzLjA5MUgyNTZ2NDYuNTQ1aC00Ni41NDV6bS0xODYuMTgyIDBoNDYuNTQ1djQ2LjU0NUgyMy4yNzN6Ii8+PHBhdGggZD0iTTE4Ni4xODIgMTM5LjYzNmg0Ni41NDV2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZmlsbD0iI2ViNTgyOSIgZD0iTTIwOS40NTUgMTM5LjYzNkgyNTZ2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZD0iTTE4Ni4xODIgMTg2LjE4Mmg0Ni41NDV2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZmlsbD0iI2ViNTgyOSIgZD0iTTIzLjI3MyAxMzkuNjM2aDQ2LjU0NXY0Ni41NDVIMjMuMjczeiIvPjxwYXRoIGZpbGw9IiNlYTMzMjYiIGQ9Ik0yMDkuNDU1IDE4Ni4xODJIMjU2djQ2LjU0NWgtNDYuNTQ1em0tMTg2LjE4MiAwaDQ2LjU0NXY0Ni41NDVIMjMuMjczeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPk1pc3RyYWwgQUk8L3RpdGxlPjxwYXRoIGQ9Ik0xODYuMTgyIDBoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNmN2QwNDYiIGQ9Ik0yMDkuNDU1IDBIMjU2djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGQ9Ik0wIDBoNDYuNTQ1djQ2LjU0NUgwem0wIDQ2LjU0NWg0Ni41NDVWOTMuMDlIMHptMCA0Ni41NDZoNDYuNTQ1djQ2LjU0NUgwem0wIDQ2LjU0NWg0Ni41NDV2NDYuNTQ1SDB6bTAgNDYuNTQ2aDQ2LjU0NXY0Ni41NDVIMHoiLz48cGF0aCBmaWxsPSIjZjdkMDQ2IiBkPSJNMjMuMjczIDBoNDYuNTQ1djQ2LjU0NUgyMy4yNzN6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTIwOS40NTUgNDYuNTQ1SDI1NlY5My4wOWgtNDYuNTQ1em0tMTg2LjE4MiAwaDQ2LjU0NVY5My4wOUgyMy4yNzN6Ii8+PHBhdGggZD0iTTEzOS42MzYgNDYuNTQ1aDQ2LjU0NVY5My4wOWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNmMmE3M2IiIGQ9Ik0xNjIuOTA5IDQ2LjU0NWg0Ni41NDVWOTMuMDloLTQ2LjU0NXptLTkzLjA5MSAwaDQ2LjU0NVY5My4wOUg2OS44MTh6Ii8+PHBhdGggZmlsbD0iI2VlNzkyZiIgZD0iTTExNi4zNjQgOTMuMDkxaDQ2LjU0NXY0Ni41NDVoLTQ2LjU0NXptNDYuNTQ1IDBoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1em0tOTMuMDkxIDBoNDYuNTQ1djQ2LjU0NUg2OS44MTh6Ii8+PHBhdGggZD0iTTkzLjA5MSAxMzkuNjM2aDQ2LjU0NXY0Ni41NDVIOTMuMDkxeiIvPjxwYXRoIGZpbGw9IiNlYjU4MjkiIGQ9Ik0xMTYuMzY0IDEzOS42MzZoNDYuNTQ1djQ2LjU0NWgtNDYuNTQ1eiIvPjxwYXRoIGZpbGw9IiNlZTc5MmYiIGQ9Ik0yMDkuNDU1IDkzLjA5MUgyNTZ2NDYuNTQ1aC00Ni41NDV6bS0xODYuMTgyIDBoNDYuNTQ1djQ2LjU0NUgyMy4yNzN6Ii8+PHBhdGggZD0iTTE4Ni4xODIgMTM5LjYzNmg0Ni41NDV2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZmlsbD0iI2ViNTgyOSIgZD0iTTIwOS40NTUgMTM5LjYzNkgyNTZ2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZD0iTTE4Ni4xODIgMTg2LjE4Mmg0Ni41NDV2NDYuNTQ1aC00Ni41NDV6Ii8+PHBhdGggZmlsbD0iI2ViNTgyOSIgZD0iTTIzLjI3MyAxMzkuNjM2aDQ2LjU0NXY0Ni41NDVIMjMuMjczeiIvPjxwYXRoIGZpbGw9IiNlYTMzMjYiIGQ9Ik0yMDkuNDU1IDE4Ni4xODJIMjU2djQ2LjU0NWgtNDYuNTQ1em0tMTg2LjE4MiAwaDQ2LjU0NXY0Ni41NDVIMjMuMjczeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMTQzIDMuNDI5djMuNDI4aC0zLjQyOXYzLjQyOWgtMy40MjhWNi44NTdINi44NTdWMy40M0gzLjQzdjEzLjcxNEgwdjMuNDI4aDEwLjI4NnYtMy40MjhINi44NTd2LTMuNDI5aDMuNDI5djMuNDI5aDMuNDI5di0zLjQyOWgzLjQyOHYzLjQyOWgtMy40Mjh2My40MjhIMjR2LTMuNDI4aC0zLjQzVjMuNDI5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MistralLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mistral AI, brand colour #FA520F. */
export function MistralLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mistral AI", style, ...props }: MistralLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MistralLogo;
