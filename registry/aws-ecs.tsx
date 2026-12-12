// AWS ECS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIENvbnRhaW5lciBTZXJ2aWNlIChFQ1MpPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1lY3MtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2M4NTExYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5MCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXdzLWVjcy1hKSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTIwNC44IDE1NC4zNDktMjUuNi0xNS4zNjNWMTAyLjRjMC0xLjE0LS42MDItMi4xOTItMS41ODctMi43NjVMMTQwLjggNzguMTYzVjQ3LjIwNmw2NCAzNy44MjF6bTQuODI5LTczLjkwNC03MC40LTQxLjZhMy4yMSAzLjIxIDAgMCAwLTMuMjE2LS4wMjZBMy4yMSAzLjIxIDAgMCAwIDEzNC40IDQxLjZWODBjMCAxLjEzNi42MDUgMi4xODkgMS41ODcgMi43NjVsMzYuODEzIDIxLjQ3MlYxNDAuOGMwIDEuMTIzLjU5MiAyLjE2NiAxLjU1NSAyLjc0MmwzMiAxOS4yYTMuMTkgMy4xOSAwIDAgMCAzLjIyMy4wNDJBMy4yIDMuMiAwIDAgMCAyMTEuMiAxNjBWODMuMmMwLTEuMTMzLS41OTUtMi4xOC0xLjU3MS0yLjc1NW0tODAuMjA1IDEzMy41MTdMNTQuNCAxNzQuMDc3di04OS4wNWw2NC0zNy44MnYzMS4wMzZMODQuNjgyIDk5LjdhMy4yIDMuMiAwIDAgMC0xLjQ4MiAyLjd2NTQuNGMwIDEuMTk0LjY2NiAyLjI4OCAxLjcyMiAyLjgzOGw0My4wNSAyMi40Yy45MjQuNDggMi4wMjUuNDg0IDIuOTQ2LjAwNGw0MS43NjctMjEuNTgxIDI1LjcwMiAxNS40MjR6bTc3LjAyNC00MC43MDgtMzItMTkuMmEzLjIgMy4yIDAgMCAwLTMuMTE3LS4wOTZsLTQxLjg3NSAyMS42MzZMODkuNiAxNTQuODU4di01MC43MDFMMTIzLjMxOCA4Mi43QTMuMiAzLjIgMCAwIDAgMTI0LjggODBWNDEuNmEzLjIgMy4yIDAgMCAwLTEuNjEzLTIuNzgyIDMuMjEgMy4yMSAwIDAgMC0zLjIxNi4wMjZsLTcwLjQgNDEuNkEzLjIgMy4yIDAgMCAwIDQ4IDgzLjJWMTc2YzAgMS4xOC42NTMgMi4yNjkgMS42OTYgMi44MjZsNzguMjUzIDQxLjZhMy4yIDMuMiAwIDAgMCAzLjA1LS4wMjZsNzUuMzUtNDEuNmEzLjIgMy4yIDAgMCAwIDEuNjUyLTIuNzQyIDMuMjEgMy4yMSAwIDAgMC0xLjU1My0yLjgwNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVjcy1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBDb250YWluZXIgU2VydmljZSAoRUNTKTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTIwNC44IDE1NC4zNDktMjUuNi0xNS4zNjNWMTAyLjRjMC0xLjE0LS42MDItMi4xOTItMS41ODctMi43NjVMMTQwLjggNzguMTYzVjQ3LjIwNmw2NCAzNy44MjF6bTQuODI5LTczLjkwNC03MC40LTQxLjZhMy4yMSAzLjIxIDAgMCAwLTMuMjE2LS4wMjZBMy4yMSAzLjIxIDAgMCAwIDEzNC40IDQxLjZWODBjMCAxLjEzNi42MDUgMi4xODkgMS41ODcgMi43NjVsMzYuODEzIDIxLjQ3MlYxNDAuOGMwIDEuMTIzLjU5MiAyLjE2NiAxLjU1NSAyLjc0MmwzMiAxOS4yYTMuMTkgMy4xOSAwIDAgMCAzLjIyMy4wNDJBMy4yIDMuMiAwIDAgMCAyMTEuMiAxNjBWODMuMmMwLTEuMTMzLS41OTUtMi4xOC0xLjU3MS0yLjc1NW0tODAuMjA1IDEzMy41MTdMNTQuNCAxNzQuMDc3di04OS4wNWw2NC0zNy44MnYzMS4wMzZMODQuNjgyIDk5LjdhMy4yIDMuMiAwIDAgMC0xLjQ4MiAyLjd2NTQuNGMwIDEuMTk0LjY2NiAyLjI4OCAxLjcyMiAyLjgzOGw0My4wNSAyMi40Yy45MjQuNDggMi4wMjUuNDg0IDIuOTQ2LjAwNGw0MS43NjctMjEuNTgxIDI1LjcwMiAxNS40MjR6bTc3LjAyNC00MC43MDgtMzItMTkuMmEzLjIgMy4yIDAgMCAwLTMuMTE3LS4wOTZsLTQxLjg3NSAyMS42MzZMODkuNiAxNTQuODU4di01MC43MDFMMTIzLjMxOCA4Mi43QTMuMiAzLjIgMCAwIDAgMTI0LjggODBWNDEuNmEzLjIgMy4yIDAgMCAwLTEuNjEzLTIuNzgyIDMuMjEgMy4yMSAwIDAgMC0zLjIxNi4wMjZsLTcwLjQgNDEuNkEzLjIgMy4yIDAgMCAwIDQ4IDgzLjJWMTc2YzAgMS4xOC42NTMgMi4yNjkgMS42OTYgMi44MjZsNzguMjUzIDQxLjZhMy4yIDMuMiAwIDAgMCAzLjA1LS4wMjZsNzUuMzUtNDEuNmEzLjIgMy4yIDAgMCAwIDEuNjUyLTIuNzQyIDMuMjEgMy4yMSAwIDAgMC0xLjU1My0yLjgwNCIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1lY3MtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AwsEcsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS ECS, brand colour #C8511B. */
export function AwsEcsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS ECS", style, ...props }: AwsEcsLogoProps) {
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

export default AwsEcsLogo;
