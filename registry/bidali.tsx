// Bidali logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNC44OCAyNCI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJiaWRhbGktX1JfMTZwNl8tbGlnaHQtdG9wIiBjeD0iMzIlIiBjeT0iOTMlIiByPSI3MS44NDclIiBmeD0iMzIlIiBmeT0iOTMlIj48c3RvcCBvZmZzZXQ9IjMxLjY1NyUiIHN0b3AtY29sb3I9IiNlNDUxN2YiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM0YjRkZjEiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmlkYWxpLV9SXzE2cDZfLWxpZ2h0LWJvdHRvbSIgeDE9Ii0xNCUiIHgyPSIzMy4wODglIiB5MT0iMTExLjMyMiUiIHkyPSItMy42MTYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZTQ1MTdmIi8+PHN0b3Agb2Zmc2V0PSI2Mi44MiUiIHN0b3AtY29sb3I9IiNlMzUxODAiLz48c3RvcCBvZmZzZXQ9Ijk2LjY0MiUiIHN0b3AtY29sb3I9IiM0YjRkZjEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2JpZGFsaS1fUl8xNnA2Xy1saWdodC10b3ApIiBkPSJNMCA3LjQxN0MwIDMuMzIxIDMuMzMxIDAgNy40NCAwczcuNDQgMy4zMjEgNy40NCA3LjQxN2MwIDEuMDYtLjE5MiAyLjA4Ny0uNTk1IDIuOTk5LS40NS0uNDg0LS44OTMtLjg5My0xLjQ4OC0xLjE5YTYuNSA2LjUgMCAwIDAgLjI5Ny0xLjgwOWMwLTMuMDY4LTIuNTc3LTUuNTYzLTUuNjU0LTUuNTYzUzEuNzg2IDQuMzUgMS43ODYgNy40MTdzMi41NzcgNS42NzcgNS42NTQgNS42NzdjMS4xMjYgMCAxLjk5NS40IDIuNjc4IDEuMTktLjg2Ny4zNTQtMS42ODQuNTk2LTIuNjc4LjU5NkMzLjMzMSAxNC44OCAwIDExLjUxMyAwIDcuNDE3Ii8+PHBhdGggZmlsbD0idXJsKCNiaWRhbGktX1JfMTZwNl8tbGlnaHQtYm90dG9tKSIgZD0iTTcuNDQgOS4zNmMtLjk5NCAwLTEuODEuMjM5LTIuNjc4LjU4Ny42ODMuNzggMS41NTIgMS4yNDMgMi42NzggMS4yNDMgMy4wNzcgMCA1LjY1NCAyLjQ2MiA1LjY1NCA1LjQ5cy0yLjU3NyA1LjYwMy01LjY1NCA1LjYwMy01LjU4LTIuNTc1LTUuNTgtNS42MDNjMC0uNTc2LjA1NS0xLjIxNi4yMjMtMS43NC0uNTQ0LS4zNzQtMS4wMDMtLjcyMi0xLjQ1My0xLjItLjQwMy45LS42MyAxLjg5My0uNjMgMi45NEMwIDIwLjcyMiAzLjMzMSAyNCA3LjQ0IDI0czcuNDQtMy4yNzggNy40NC03LjMyLTMuMzMxLTcuMzItNy40NC03LjMyIi8+PC9zdmc+Cg==";

export type BidaliLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bidali, brand colour #4B4DF1. */
export function BidaliLogo({ size = 48, alt = "Bidali", style, ...props }: BidaliLogoProps) {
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

export default BidaliLogo;
