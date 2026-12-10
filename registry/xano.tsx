// Xano logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0idXJsKCN4YW5vLWEpIiBkPSJNMTkuMzAyLjI2aDYuOTY0Yy4yMDMgMCAuMzAyLjI1LjE1My4zODlMMTguNDUgOC4xMzdhLjIyNS4yMjUgMCAwIDEtLjMwNyAwbC0zLjUyNi0zLjMxNGEuMjI1LjIyNSAwIDAgMSAwLS4zMjdMMTguOTk1LjM4MmEuNDUuNDUgMCAwIDEgLjMwOC0uMTIyIi8+PHBhdGggZmlsbD0idXJsKCN4YW5vLWIpIiBkPSJNMTkuMzAyIDE3Ljc2MWg2Ljk2NGEuMjI1LjIyNSAwIDAgMCAuMTUzLS4zODhMMTguNDUgOS44ODVhLjIyNS4yMjUgMCAwIDAtLjMwNyAwbC0zLjUyNiAzLjMxM2EuMjI1LjIyNSAwIDAgMCAwIC4zMjhsNC4zNzcgNC4xMTNhLjQ1LjQ1IDAgMCAwIC4zMDguMTIyIi8+PHBhdGggZmlsbD0iIzExMTgyNyIgZD0iTTguMzM4LjM4MmEuNDUuNDUgMCAwIDAtLjMwNy0uMTIxSDEuMDY3YS4yMjUuMjI1IDAgMCAwLS4xNTQuMzg4TDkuODExIDkuMDEuOTEzIDE3LjM3M2EuMjI1LjIyNSAwIDAgMCAuMTU0LjM4OGg2Ljk2NGEuNDUuNDUgMCAwIDAgLjMwNy0uMTIybDkuMDEtOC40NjRhLjIyNS4yMjUgMCAwIDAgMC0uMzI3eiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ieGFuby1hIiB4MT0iMjYuODMyIiB4Mj0iMTguNjI1IiB5MT0iLjI2IiB5Mj0iOC4yODEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjNTBhNWZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGI1YWZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Inhhbm8tYiIgeDE9IjI2LjgzMiIgeDI9IjE4LjYyNSIgeTE9IjE3Ljc2MSIgeTI9IjkuNzQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjNTBhNWZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGI1YWZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0idXJsKCN4YW5vLWEpIiBkPSJNMTkuMzAyLjI2aDYuOTY0Yy4yMDMgMCAuMzAyLjI1LjE1My4zODlMMTguNDUgOC4xMzdhLjIyNS4yMjUgMCAwIDEtLjMwNyAwbC0zLjUyNi0zLjMxNGEuMjI1LjIyNSAwIDAgMSAwLS4zMjdMMTguOTk1LjM4MmEuNDUuNDUgMCAwIDEgLjMwOC0uMTIyIi8+PHBhdGggZmlsbD0idXJsKCN4YW5vLWIpIiBkPSJNMTkuMzAyIDE3Ljc2MWg2Ljk2NGEuMjI1LjIyNSAwIDAgMCAuMTUzLS4zODhMMTguNDUgOS44ODVhLjIyNS4yMjUgMCAwIDAtLjMwNyAwbC0zLjUyNiAzLjMxM2EuMjI1LjIyNSAwIDAgMCAwIC4zMjhsNC4zNzcgNC4xMTNhLjQ1LjQ1IDAgMCAwIC4zMDguMTIyIi8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTguMzM4LjM4MmEuNDUuNDUgMCAwIDAtLjMwNy0uMTIxSDEuMDY3YS4yMjUuMjI1IDAgMCAwLS4xNTQuMzg4TDkuODExIDkuMDEuOTEzIDE3LjM3M2EuMjI1LjIyNSAwIDAgMCAuMTU0LjM4OGg2Ljk2NGEuNDUuNDUgMCAwIDAgLjMwNy0uMTIybDkuMDEtOC40NjRhLjIyNS4yMjUgMCAwIDAgMC0uMzI3eiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ieGFuby1hIiB4MT0iMjYuODMyIiB4Mj0iMTguNjI1IiB5MT0iLjI2IiB5Mj0iOC4yODEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjNTBhNWZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGI1YWZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Inhhbm8tYiIgeDE9IjI2LjgzMiIgeDI9IjE4LjYyNSIgeTE9IjE3Ljc2MSIgeTI9IjkuNzQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjNTBhNWZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGI1YWZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkuMzAyLjI2aDYuOTY0Yy4yMDMgMCAuMzAyLjI1LjE1My4zODlMMTguNDUgOC4xMzdhLjIyNS4yMjUgMCAwIDEtLjMwNyAwbC0zLjUyNi0zLjMxNGEuMjI1LjIyNSAwIDAgMSAwLS4zMjdMMTguOTk1LjM4MmEuNDUuNDUgMCAwIDEgLjMwOC0uMTIyIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkuMzAyIDE3Ljc2MWg2Ljk2NGEuMjI1LjIyNSAwIDAgMCAuMTUzLS4zODhMMTguNDUgOS44ODVhLjIyNS4yMjUgMCAwIDAtLjMwNyAwbC0zLjUyNiAzLjMxM2EuMjI1LjIyNSAwIDAgMCAwIC4zMjhsNC4zNzcgNC4xMTNhLjQ1LjQ1IDAgMCAwIC4zMDguMTIyIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNOC4zMzguMzgyYS40NS40NSAwIDAgMC0uMzA3LS4xMjFIMS4wNjdhLjIyNS4yMjUgMCAwIDAtLjE1NC4zODhMOS44MTEgOS4wMS45MTMgMTcuMzczYS4yMjUuMjI1IDAgMCAwIC4xNTQuMzg4aDYuOTY0YS40NS40NSAwIDAgMCAuMzA3LS4xMjJsOS4wMS04LjQ2NGEuMjI1LjIyNSAwIDAgMCAwLS4zMjd6Ii8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ4YW5vLWEiIHgxPSIyNi44MzIiIHgyPSIxOC42MjUiIHkxPSIuMjYiIHkyPSI4LjI4MSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Inhhbm8tYiIgeDE9IjI2LjgzMiIgeDI9IjE4LjYyNSIgeTE9IjE3Ljc2MSIgeTI9IjkuNzQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSJjdXJyZW50Q29sb3IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=\") center / contain no-repeat";

export type XanoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Xano, brand colour #50A5FF. */
export function XanoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Xano", style, ...props }: XanoLogoProps) {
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

export default XanoLogo;
