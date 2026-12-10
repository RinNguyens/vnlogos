// Chart.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPkNoYXJ0anM8L3RpdGxlPjxwYXRoIGZpbGw9IiMzNmEyZWIiIGQ9Ik0yNDguNTcyIDE0OC44MDdjLTQxLjMyLjgxMS0zMi43MTMgMjYuOTY5LTYxLjgzMyAzMy41ODQtMjkuNTgyIDYuNzItMzQuMjUyLTcyLjI0OC02My44MjYtNzIuMjQ4LTI5LjU3OSAwLTM2LjEzIDc2LjcwOS03My4xNjYgMTI5LjM3bC0xLjA1NyAxLjQ5MSA3OS40MDQgNDUuODM2IDEyMC40NzgtNjkuNTUxeiIvPjxwYXRoIGZpbGw9IiNmZmNlNTYiIGQ9Ik0yNDguNTcyIDE0Ni40MjZjLTEzLjgzMi0xNy43NTItMjMuMjE0LTM4LjE2LTQzLjQtMzguMTYtMzUuNzIgMC0yNi4zMiA1OC4yNzEtNjUuNzk4IDU4LjI3MS0zOS40ODIgMC00My42MzMtNjIuNjc5LTg4LjM1OC0zLjc1OS0xNC4yNTIgMTguNzc0LTI1LjcyMyAzOS43MDctMzQuNzM0IDU5LjUxNWwxMTEuODEyIDY0LjU0OSAxMjAuNDc4LTY5LjU1MXoiLz48cGF0aCBmaWxsPSIjZmU2MTg0IiBkPSJNNy42MTMgMTcwLjU2NGMxMy41NTUtMzcuNTM4IDE5LjQwNS02Ny45NCA0NS4yODMtNjcuOTQgMzkuNDc4IDAgNDguODc1IDExMC45MDggODIuNzE4IDk5LjYyNSAzMy44MzgtMTEuMjc4IDMwLjA3Ny03MS40MzIgODIuNzE5LTcxLjQzMiAxMC4wMiAwIDIwLjI1IDYuMTM4IDMwLjI0MSAxNi4wNjd2NzAuNDA1bC0xMjAuNDc4IDY5LjU1TDcuNjEzIDIxNy4yOXoiIG9wYWNpdHk9Ii44Ii8+PHBhdGggZmlsbD0iI2U3ZTllZCIgZD0iTTEyOCAyOTUuNTYgMCAyMjEuNjczVjczLjg5TDEyOCAwbDEyOCA3My44OXYxNDcuNzh6TTE1LjAzOSAyMTIuOTkgMTI4IDI3OC4ybDExMi45NjEtNjUuMjFWODIuNTcyTDEyOCAxNy4zNjIgMTUuMDM5IDgyLjU3MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCAxLjYwNSA2djEyTDEyIDI0bDEwLjM5NS02VjZ6bTAgMS40MSA5LjE3MiA1LjI5NXYxMC41OUwxMiAyMi41OWwtOS4xNzItNS4yOTVWNi43MDV6TTUuOTAyIDguMzM0Yy0xLjMwNiAwLTEuOTgzLjk1Ni0yLjU3NCAyLjQxdjYuMjYyTDEyIDIyLjAxNGw4LjY3Mi01LjAwOHYtNS45NzFjLS40NDctLjI2NC0uODk0LS40MTItMS4zMzYtLjQxMi00LjI3NSAwLTMuOTcgNC44ODUtNi43MTcgNS44LTIuNzQ4LjkxNy0zLjUxMS04LjA4OS02LjcxNy04LjA4OW0xMi4zNjQuNDU3Yy0yLjkgMC0yLjEzNyA0LjczMi01LjM0MiA0LjczMi0xLjYzIDAtMi41Mi0xLjMxNy0zLjQ3Ny0xLjk4MS4xNDguMzI2LjMuNjU1LjQ0Mi45OC40NjcgMS4wNjguOTIyIDIuMDkgMS4zNzkgMi43MzQuMjI4LjMyMi40NTUuNTQxLjY0NC42NDRhLjYuNiAwIDAgMCAuNTQ5LjA1Yy41NTgtLjE4Ny45NjgtLjU3MSAxLjM2LTEuMTEyLjM5LS41NDEuNzQtMS4yMjggMS4xNTQtMS45MTZzLjg5NC0xLjM4NSAxLjU5LTEuOTE4Yy42OTUtLjUzNCAxLjYwNy0uODgxIDIuNzctLjg4MS40NjUgMCAuOTA4LjEzNiAxLjMzNy4zNTJ2LS4xMjFjLS42MzMtLjg0OS0xLjM0OC0xLjU2My0yLjQwNi0xLjU2M20tNi42OC4xNTJjLS44NjggMC0xLjQ5MS44Mi0yLjA3NiAyLjA2LjA5NC4wNTUuMTkyLjEwNi4yNzcuMTY3IDEuMDYuNzYxIDEuNzk4IDEuODUzIDMuMTM3IDEuODUzLjY3OCAwIDEuMDY3LS4yMTggMS40MTgtLjU4NS0uNzIyLTEuNTQ2LTEuNDMyLTMuNDkyLTIuNzU2LTMuNDk1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ChartjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chart.js, brand colour #FF6384. */
export function ChartjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chart.js", style, ...props }: ChartjsLogoProps) {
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

export default ChartjsLogo;
