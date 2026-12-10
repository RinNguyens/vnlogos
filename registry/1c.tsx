// 1C logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMC4wOSA2NC4wNiAzMS4yNSI+PHBhdGggZmlsbD0iI2Q5MTkyMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCA2LjMzNnY0aDQuNTY2djIwLjk4aDRWNi4zMzZabTE0LjgwOSAyNC45OGgtNC4xNlY0LjI1OEg0LjU2NVYuMDk0SDE0LjgxWm0yMC44MjQtMTAuNjA1Yy0uMjk3IDAtMS44NzEtLjAwOC0yLjE2LS4wMzUtLjQ5My0uMDQtMS4yMDctLjExMy0xLjY2NC0uMjE5LS41Mi0uMTQtMS4wMDQtLjMyLTEuMjIzLS40NDFhNC45MiA0LjkyIDAgMCAxLTIuNTgyLTQuMzI1IDQuOTIzIDQuOTIzIDAgMCAxIDkuODQ0LS4xNmgzLjk3MmE4Ljg5IDguODkgMCAwIDAtOC44OS04LjczOGMtNC45MTQgMC04LjkwMyAzLjk4NC04LjkwMyA4Ljg5OCAwIDMuNDY1IDEuOTg5IDYuNDU3IDQuODgzIDcuOTI2LjQ0NS4yNTggMS4yODEuNTMxIDEuNTIuNTk0LjgxNi4yMTUgMS45MTQuMzYzIDIuODA0LjQyNi4zMzIuMDI3IDEuOTQyLjAzOSAyLjI4Mi4wNDN2LjAwOGgyOC41M1YyMC43MVptLTIuMzk5IDYuNDY1Yy0xLjIzOC0uMDgyLTIuNjY0LS4zMDEtMy43ODktLjYyNWEyMCAyMCAwIDAgMS0xLjMwOC0uNDg1Yy0zLjkxOC0xLjgxNi02LjY0OS01Ljc3Ny02LjY0OS0xMC4zNzUgMC02LjMwOCA1LjEzMy0xMS40NDUgMTEuNDQyLTExLjQ0NSA2LjI1NCAwIDExLjM1MSA1LjA1IDExLjQzNyAxMS4yODVINDguNUM0OC40MTQgNy4wMiA0MS40NjUuMTE3IDMyLjkzLjExN2MtOC41ODYgMC0xNS41NzUgNi45ODgtMTUuNTc1IDE1LjU3NCAwIDUuOTE4IDMuMzI5IDExLjA2NyA4LjIwOCAxMy43Ljg3OC40NjQgMi4xNC45NDUgMi41NyAxLjA3NCAxLjM5LjQxNCAzLjA5NC42ODcgNC42MTMuODA1LjUxNi4wMzkgMi4zMTYuMDU4IDIuODQuMDYySDY0LjA1di00LjExN0gzNS42MzNjLS4zNzUgMC0yLjAyOC0uMDE2LTIuMzk5LS4wNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMC4wOSA2NC4wNiAzMS4yNSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDYuMzM2djRoNC41NjZ2MjAuOThoNFY2LjMzNlptMTQuODA5IDI0Ljk4aC00LjE2VjQuMjU4SDQuNTY1Vi4wOTRIMTQuODFabTIwLjgyNC0xMC42MDVjLS4yOTcgMC0xLjg3MS0uMDA4LTIuMTYtLjAzNS0uNDkzLS4wNC0xLjIwNy0uMTEzLTEuNjY0LS4yMTktLjUyLS4xNC0xLjAwNC0uMzItMS4yMjMtLjQ0MWE0LjkyIDQuOTIgMCAwIDEtMi41ODItNC4zMjUgNC45MjMgNC45MjMgMCAwIDEgOS44NDQtLjE2aDMuOTcyYTguODkgOC44OSAwIDAgMC04Ljg5LTguNzM4Yy00LjkxNCAwLTguOTAzIDMuOTg0LTguOTAzIDguODk4IDAgMy40NjUgMS45ODkgNi40NTcgNC44ODMgNy45MjYuNDQ1LjI1OCAxLjI4MS41MzEgMS41Mi41OTQuODE2LjIxNSAxLjkxNC4zNjMgMi44MDQuNDI2LjMzMi4wMjcgMS45NDIuMDM5IDIuMjgyLjA0M3YuMDA4aDI4LjUzVjIwLjcxWm0tMi4zOTkgNi40NjVjLTEuMjM4LS4wODItMi42NjQtLjMwMS0zLjc4OS0uNjI1YTIwIDIwIDAgMCAxLTEuMzA4LS40ODVjLTMuOTE4LTEuODE2LTYuNjQ5LTUuNzc3LTYuNjQ5LTEwLjM3NSAwLTYuMzA4IDUuMTMzLTExLjQ0NSAxMS40NDItMTEuNDQ1IDYuMjU0IDAgMTEuMzUxIDUuMDUgMTEuNDM3IDExLjI4NUg0OC41QzQ4LjQxNCA3LjAyIDQxLjQ2NS4xMTcgMzIuOTMuMTE3Yy04LjU4NiAwLTE1LjU3NSA2Ljk4OC0xNS41NzUgMTUuNTc0IDAgNS45MTggMy4zMjkgMTEuMDY3IDguMjA4IDEzLjcuODc4LjQ2NCAyLjE0Ljk0NSAyLjU3IDEuMDc0IDEuMzkuNDE0IDMuMDk0LjY4NyA0LjYxMy44MDUuNTE2LjAzOSAyLjMxNi4wNTggMi44NC4wNjJINjQuMDV2LTQuMTE3SDM1LjYzM2MtLjM3NSAwLTIuMDI4LS4wMTYtMi4zOTktLjA0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type Logo1cProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** 1C, brand colour #D91920. */
export function Logo1c({ size = 48, variant = "icon", color = "currentColor", alt = "1C", style, ...props }: Logo1cProps) {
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

export default Logo1c;
