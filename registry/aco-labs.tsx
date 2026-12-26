// ACO Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFjby1sYWJzLXBhaW50MF9saW5lYXJfMzEyMF8zMjMxIiB4MT0iMzQuODIiIHgyPSItLjYiIHkxPSIuNjgiIHkyPSIzNS4wNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNmOGY3ZjIiLz48c3RvcCBvZmZzZXQ9Ii41MiIgc3RvcC1jb2xvcj0iIzgwZjBmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcyZjllMiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhY28tbGFicy1wYWludDFfbGluZWFyXzMxMjBfMzIzMSIgeDE9IjM0LjgyIiB4Mj0iLS42IiB5MT0iLjY4IiB5Mj0iMzUuMDUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZjhmN2YyIi8+PHN0b3Agb2Zmc2V0PSIuNTIiIHN0b3AtY29sb3I9IiM4MGYwZmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3MmY5ZTIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzAwMWMyOSIgcng9IjExMiIvPjxwYXRoIGZpbGw9InVybCgjYWNvLWxhYnMtcGFpbnQwX2xpbmVhcl8zMTIwXzMyMzEpIiBkPSJNMjAuODkgOC45M3Y1LjM1YS44LjggMCAwIDEtLjguOGgtNS4zNmEuOC44IDAgMCAxLS44LS44VjguOTNhLjguOCAwIDAgMC0uOC0uOEguOGEuOC44IDAgMCAwLS44Ljh2NS4zNWMwIC40NC4zNi44LjguOGgxMi4zM2EuOC44IDAgMCAxIC44Ljh2NS4zNGEuOC44IDAgMCAxLS44LjhINy43NmEuOC44IDAgMCAwLS44Ljh2NS4zM2EuOC44IDAgMCAxLS44LjhILjhhLjguOCAwIDAgMC0uOC44djUuMzRjMCAuNDQuMzYuOC44LjhoNS4zNmEuOC44IDAgMCAwIC44LS44di01LjM0YS44LjggMCAwIDEgLjgtLjhoNS4zN2EuOC44IDAgMCAwIC44LS44di01LjM0YS44LjggMCAwIDEgLjgtLjhoNS4zNmEuOC44IDAgMCAxIC44Ljh2NS4zNGMwIC40NC4zNi44LjguOGg1LjM2YS44LjggMCAwIDEgLjguOHY1LjM0YzAgLjQ0LjM2LjguOC44aDUuMzZhLjguOCAwIDAgMCAuOC0uOHYtNS4zNGEuOC44IDAgMCAwLS44LS44aC01LjM2YS44LjggMCAwIDEtLjgtLjh2LTUuMzRhLjguOCAwIDAgMC0uOC0uOEgyMS43YS44LjggMCAwIDEtLjgtLjh2LTUuMzRhLjguOCAwIDAgMSAuOC0uOGgxMi4zMmEuOC44IDAgMCAwIC44LS44VjguOTRhLjguOCAwIDAgMC0uOC0uOEgyMS43YS44LjggMCAwIDAtLjguOCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTEyLjYxIDEwNi4zKXNjYWxlKDguMjM3KSIvPjxwYXRoIGZpbGw9InVybCgjYWNvLWxhYnMtcGFpbnQxX2xpbmVhcl8zMTIwXzMyMzEpIiBkPSJNMTcuNC40NmEzLjg0IDMuODQgMCAxIDAgMCA3LjY4IDMuODQgMy44NCAwIDEgMCAwLTcuNjgiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExMi42MSAxMDYuMylzY2FsZSg4LjIzNykiLz48L3N2Zz4K";

export type AcoLabsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ACO Labs, brand colour #80F0FC. */
export function AcoLabsLogo({ size = 48, alt = "ACO Labs", style, ...props }: AcoLabsLogoProps) {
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

export default AcoLabsLogo;
