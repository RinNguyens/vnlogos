// Meteora logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTIxMjFjIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNS4yNyAyNC43NylzY2FsZSg1Ljg3MzgzKSI+PHBhdGggZmlsbD0idXJsKCNtZXRlb3JhLXBhaW50MF9saW5lYXJfNTQyOF8zMykiIGQ9Ik0yNS45MyA5LjYzYy40Ni0uNDYgMS4xNy0uNDMgMS40Ny4wNXEuNDguOC43MyAxLjY4Yy4xLjM0LS4wMi43My0uMyAxLjAxbC05IDkuMDFxLS44NC44My0xLjk0IDEuMDdsLS43NS4xNmMtLjcxLjE2LTEuNC41My0xLjk0IDEuMDdMNy4zIDMwLjZjLS4zLTEuMTQtLjQzLTEuOS41LTIuODJ6bTEuOTUgMy44OGMuMy0uMy43Ny0uMTMuNzQuMjdhMTEuNCAxMS40IDAgMCAxLTMuNCA3LjA1Yy0xLjU4IDEuNzItNi4wMiA0LjM1LTkuMTkgNi4xMi0uNjUuMzYtMS4xNy0uNDEtLjY0LS45NHptLTQuMTQtNy41MmMuMjgtLjI5LjctLjM1IDEtLjE1LjYuNCAxLjE2IDEgMS40NCAxLjcyLjExLjI3LjAyLjYxLS4yMi44NWwtOS43IDkuN2E0IDQgMCAwIDEtMS45NCAxLjA3bC0uNzUuMTZjLS43MS4xNi0xLjQuNTQtMS45MyAxLjA4TDUuNjUgMjYuNGMtLjMtMS4xNC0uMTUtMi4xNy43Ny0zLjF6bS00LjExLTEuNzNjLjU0LS41NCAxLjMxLS43NSAxLjk1LS41cS42LjIyIDEuMTUuNTVjLjQ4LjI5LjUgMSAuMDUgMS40NGwtOC44NyA4Ljg3Yy0uNS41MS0xLjIuNzgtMS44Ni43NC0uNy0uMDYtMS40Mi4yMy0xLjk2Ljc3bC00Ljg2IDQuODZhMy41IDMuNSAwIDAgMSAxLTMuMzR6TTE4LjIgMy40Yy40MiAwIC41OS41LjI2LjgzbC00LjYgNC42LTQuODMgNC44My0xLjUgMS41Yy0uMy4zLS43Ny4wMi0uNi0uMzdsMS40Ni0zLjNxLjEyLS4zMS4yNy0uNjJ2LS4wMmExOSAxOSAwIDAgMSAzLjQ3LTQuOTNBNy44IDcuOCAwIDAgMSAxOC4yIDMuNCIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibWV0ZW9yYS1wYWludDBfbGluZWFyXzU0MjhfMzMiIHgxPSIzMyIgeDI9IjkuNTYiIHkxPSIzLjQzIiB5Mj0iMzAuNTMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZjViZDAwIi8+PHN0b3Agb2Zmc2V0PSIuMzYiIHN0b3AtY29sb3I9IiNmNTRiMDAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2ZTQ1ZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L2c+PC9zdmc+Cg==";

export type MeteoraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Meteora, brand colour #12121C. */
export function MeteoraLogo({ size = 48, alt = "Meteora", style, ...props }: MeteoraLogoProps) {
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

export default MeteoraLogo;
