// Crystal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjYwIC00IDM5MiA1MjMiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iY3J5c3RhbC1leGNoYW5nZS1hIiB4MT0iMzQwIiB5MT0iNjAiIHgyPSIyMzAiIHkyPSI0MjAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3NjdEQzMiLz48c3RvcCBvZmZzZXQ9IjAuMyIgc3RvcC1jb2xvcj0iIzg3OEVEMiIvPjxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iI0E5QjFFRSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0I1QkRGNyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjY3J5c3RhbC1leGNoYW5nZS1hKSIgZD0iTTI2OS40IDBMMzU1LjYgMTAyLjdMMjk0LjQgMTgwLjVMMjU1LjUgMTM0LjFMMTc3LjIgMjMzLjZMMjE2LjEgMjgwLjJMMTU3LjIgMzU1LjFMNzEuMiAyNTJaTTI5Ny45IDI0MkwzNTguOSAxNjQuNEw0NDEgMjYyLjdMMjQyLjggNTE1TDE2MC43IDQxNi44TDIxOS41IDM0MS44TDI1OS40IDM4OS4zTDMzNy44IDI4OS42WiIvPjwvc3ZnPg==";

export type CrystalExchangeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Crystal, brand colour #878ED2. */
export function CrystalExchangeLogo({ size = 48, alt = "Crystal", style, ...props }: CrystalExchangeLogoProps) {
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

export default CrystalExchangeLogo;
