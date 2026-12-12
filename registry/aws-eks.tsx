// AWS EKS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIEt1YmVybmV0ZXMgU2VydmljZSAoRUtTKTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhd3MtZWtzLWEiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNjODUxMWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmOTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2F3cy1la3MtYSkiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNDkuODk0IDEwMy4wMzctMjEuODUyIDI1LjM0NyAyMy43NyAyNy43MjVoLTguODcxTDEyMS42IDEzMS4ydjI1LjZoLTYuNHYtNTQuNGg2LjR2MjIuNGwxOS43OC0yMS43NjN6bTU0LjkwNiA1MS4zMTItMjUuNi0xNS4zNjNWMTAyLjRjMC0xLjE0LS42MDItMi4xOTItMS41ODctMi43NjVMMTQwLjggNzguMTYzVjQ3LjIwNmw2NCAzNy44MjF6bTQuODI5LTczLjkwNC03MC40LTQxLjZhMy4yMSAzLjIxIDAgMCAwLTMuMjE2LS4wMjZBMy4yMSAzLjIxIDAgMCAwIDEzNC40IDQxLjZWODBjMCAxLjEzNi42MDUgMi4xODkgMS41ODcgMi43NjVsMzYuODEzIDIxLjQ3MlYxNDAuOGMwIDEuMTIzLjU5MiAyLjE2NiAxLjU1NSAyLjc0MmwzMiAxOS4yYTMuMTkgMy4xOSAwIDAgMCAzLjIyMy4wNDJBMy4yIDMuMiAwIDAgMCAyMTEuMiAxNjBWODMuMmMwLTEuMTMzLS41OTUtMi4xOC0xLjU3MS0yLjc1NW0tODAuMjA1IDEzMy41MTdMNTQuNCAxNzQuMDc3di04OS4wNWw2NC0zNy44MnYzMS4wMzZMODQuNjgyIDk5LjdhMy4yIDMuMiAwIDAgMC0xLjQ4MiAyLjd2NTQuNGMwIDEuMTk0LjY2NiAyLjI4OCAxLjcyMiAyLjgzOGw0My4wNSAyMi40Yy45MjQuNDggMi4wMjUuNDg0IDIuOTQ2LjAwNGw0MS43NjctMjEuNTgxIDI1LjcwMiAxNS40MjR6bTc3LjAyNC00MC43MDgtMzItMTkuMmEzLjIgMy4yIDAgMCAwLTMuMTE3LS4wOTZsLTQxLjg3NSAyMS42MzZMODkuNiAxNTQuODU4di01MC43MDFMMTIzLjMxOCA4Mi43QTMuMiAzLjIgMCAwIDAgMTI0LjggODBWNDEuNmEzLjIgMy4yIDAgMCAwLTEuNjEzLTIuNzgyIDMuMjEgMy4yMSAwIDAgMC0zLjIxNi4wMjZsLTcwLjQgNDEuNkEzLjIgMy4yIDAgMCAwIDQ4IDgzLjJWMTc2YzAgMS4xOC42NTMgMi4yNjkgMS42OTYgMi44MjZsNzguMjUzIDQxLjZhMy4yIDMuMiAwIDAgMCAzLjA1LS4wMjZsNzUuMzUtNDEuNmEzLjIgMy4yIDAgMCAwIDEuNjUyLTIuNzQyIDMuMjEgMy4yMSAwIDAgMC0xLjU1My0yLjgwNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVrcy1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBLdWJlcm5ldGVzIFNlcnZpY2UgKEVLUyk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Im0xNDkuODk0IDEwMy4wMzctMjEuODUyIDI1LjM0NyAyMy43NyAyNy43MjVoLTguODcxTDEyMS42IDEzMS4ydjI1LjZoLTYuNHYtNTQuNGg2LjR2MjIuNGwxOS43OC0yMS43NjN6bTU0LjkwNiA1MS4zMTItMjUuNi0xNS4zNjNWMTAyLjRjMC0xLjE0LS42MDItMi4xOTItMS41ODctMi43NjVMMTQwLjggNzguMTYzVjQ3LjIwNmw2NCAzNy44MjF6bTQuODI5LTczLjkwNC03MC40LTQxLjZhMy4yMSAzLjIxIDAgMCAwLTMuMjE2LS4wMjZBMy4yMSAzLjIxIDAgMCAwIDEzNC40IDQxLjZWODBjMCAxLjEzNi42MDUgMi4xODkgMS41ODcgMi43NjVsMzYuODEzIDIxLjQ3MlYxNDAuOGMwIDEuMTIzLjU5MiAyLjE2NiAxLjU1NSAyLjc0MmwzMiAxOS4yYTMuMTkgMy4xOSAwIDAgMCAzLjIyMy4wNDJBMy4yIDMuMiAwIDAgMCAyMTEuMiAxNjBWODMuMmMwLTEuMTMzLS41OTUtMi4xOC0xLjU3MS0yLjc1NW0tODAuMjA1IDEzMy41MTdMNTQuNCAxNzQuMDc3di04OS4wNWw2NC0zNy44MnYzMS4wMzZMODQuNjgyIDk5LjdhMy4yIDMuMiAwIDAgMC0xLjQ4MiAyLjd2NTQuNGMwIDEuMTk0LjY2NiAyLjI4OCAxLjcyMiAyLjgzOGw0My4wNSAyMi40Yy45MjQuNDggMi4wMjUuNDg0IDIuOTQ2LjAwNGw0MS43NjctMjEuNTgxIDI1LjcwMiAxNS40MjR6bTc3LjAyNC00MC43MDgtMzItMTkuMmEzLjIgMy4yIDAgMCAwLTMuMTE3LS4wOTZsLTQxLjg3NSAyMS42MzZMODkuNiAxNTQuODU4di01MC43MDFMMTIzLjMxOCA4Mi43QTMuMiAzLjIgMCAwIDAgMTI0LjggODBWNDEuNmEzLjIgMy4yIDAgMCAwLTEuNjEzLTIuNzgyIDMuMjEgMy4yMSAwIDAgMC0zLjIxNi4wMjZsLTcwLjQgNDEuNkEzLjIgMy4yIDAgMCAwIDQ4IDgzLjJWMTc2YzAgMS4xOC42NTMgMi4yNjkgMS42OTYgMi44MjZsNzguMjUzIDQxLjZhMy4yIDMuMiAwIDAgMCAzLjA1LS4wMjZsNzUuMzUtNDEuNmEzLjIgMy4yIDAgMCAwIDEuNjUyLTIuNzQyIDMuMjEgMy4yMSAwIDAgMC0xLjU1My0yLjgwNCIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1la3MtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AwsEksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS EKS, brand colour #C8511B. */
export function AwsEksLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS EKS", style, ...props }: AwsEksLogoProps) {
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

export default AwsEksLogo;
