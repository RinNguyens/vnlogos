// Cohere logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAuMSAtMC40IDIwLjM2IDIwLjgiPjx0aXRsZT5Db2hlcmU8L3RpdGxlPjxkZWZzPjxjbGlwUGF0aCBpZD0iY29oZXJlLWEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0uNSAwaDE5LjUwNnYyMEguNXoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjY29oZXJlLWEpIj48cGF0aCBmaWxsPSIjMzU1MTQ2IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik02LjgyIDExLjkwOGMuNTI1IDAgMS41Ny0uMDMgMy4wMTMtLjYzOSAxLjY4Mi0uNzEgNS4wMjktMiA3LjQ0My0zLjMyMyAxLjY4OS0uOTI2IDIuNDI5LTIuMTUxIDIuNDI5LTMuOCAwLTIuMjktMS44MS00LjE0Ni00LjA0My00LjE0Nkg2LjMwN0MzLjEgMCAuNSAyLjY2Ni41IDUuOTU0czIuNDM0IDUuOTU0IDYuMzIgNS45NTQiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiNkMThlZTIiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTguNDAyIDE2LjAxYzAtMS42MTEuOTQ3LTMuMDY0IDIuMzk5LTMuNjgybDIuOTQ2LTEuMjU0YzIuOTgtMS4yNjggNi4yNi45NzcgNi4yNiA0LjI4NiAwIDIuNTYzLTIuMDI3IDQuNjQtNC41MjcgNC42NGwtMy4xOS0uMDAyYy0yLjE0NyAwLTMuODg4LTEuNzg1LTMuODg4LTMuOTg3IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjZmY3NzU5IiBkPSJNMy44NDggMTIuNjkxQzEuOTk4IDEyLjY5MS41IDE0LjIyOC41IDE2LjEyNHYuNDQ0Qy41IDE4LjQ2NCAxLjk5OSAyMCAzLjg0OCAyMHMzLjM0Ny0xLjUzNiAzLjM0Ny0zLjQzMnYtLjQ0NGMwLTEuODk2LTEuNDk5LTMuNDMzLTMuMzQ3LTMuNDMzIi8+PC9nPjwvc3ZnPgo=";

export type CohereLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Cohere, brand colour #355146. */
export function CohereLogo({ size = 48, alt = "Cohere", style, ...props }: CohereLogoProps) {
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

export default CohereLogo;
