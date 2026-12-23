// Horizen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmVjYjE3IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDMwZTI0IiBkPSJNMTE2LjEyIDI0Ljc3Yy0yNy43NCAyLjYxLTUyLjU5IDE1Ljk4LTY5Ljg0IDM3LjYxYTEwMC42IDEwMC42IDAgMCAwLTExLjI2IDEwNy42OWMyLjQ2IDQuODYgOC4zOCAxNC40MyA4Ljk4IDE0LjQzLjEgMCAuODMtMS4xIDEuNjItMi40MyAxNy44MS0zMC4xNCA0Ny43Ni01MS4yNSA4MS44OC01Ny42NyAzLjU4LS42OCA3LjEtMS4xNSAxMi4yNS0xLjcgMy45Ny0uNCAxNi40My0uNCAyMC4yNSAwIDQuNy41MiAxMC4xNSAxLjMgMTIuNjggMS44IDEuMy4yNyAyLjUuNDIgMi42Mi4zNS4zOC0uMjMuMDUtNC45Ny0uNTctOC41Ny0zLjc1LTIyLjAxLTIxLjk1LTM5LjA4LTQ0LjI4LTQxLjUxLTIzLjcyLTIuNi00Ni4yNSAxMS45OC01My41MiAzNC42MS0xLjk1IDYuMDQtMi41NSAxMC42NS0yLjM1IDE3LjU3bC4xMiA0LjgtMS4wMy44NWMtNS44NyA0Ljc4LTggNi42Ny0xMi4zOSAxMS4wOC0yLjgzIDIuNzctNS4yIDUuMDctNS4zIDUuMDctLjIzIDAtMS4zLTMuNTMtMi4yLTcuMjgtNC41OC0xOS4wMi0uOS0zOS44NSA5Ljk1LTU2LjQyYTczLjIgNzMuMiAwIDAgMSA5MS4xNS0yNi43NWMxLjUyLjY3IDIuOTUgMS4xNyAzLjIgMS4xLjgtLjIgMjQuOTItMTUuOTUgMjQuOTItMTYuMjggMC0uNzctOS45Ny02Ljc0LTE1Ljc1LTkuNC0xMC41NS00Ljg0LTIxLTcuNjctMzIuNzItOC44NC00LjE1LS40MS0xNC40OC0uNDgtMTguNDEtLjExbTkwLjIxIDQyLjI4Yy0uMjMuMjctMTUuNDUgMjMuODUtMTUuOSAyNC42LS4xLjE3LjQ1IDEuNjIgMS4xOSAzLjI3IDE4Ljk4IDQxLjgzLTUuMTcgOTAuNi01MC4xNyAxMDEuMy0xNS43MiAzLjc1LTM0LjMgMS43MS00OC4yLTUuMzRsLTEuMjUtLjYzLTUuOTIgMy44MmMtMTYuNDEgMTAuNTUtMTkuMzMgMTIuNTMtMTkuMjUgMTIuNzguMjIuNyA3LjY3IDUuMzMgMTIuNjcgNy45IDEzLjUgNi44NyAyNy42NSAxMC4zNyA0My4yOCAxMC42OCAxOS45NC4zOSAzNy40LTQuMjEgNTQuMjItMTQuMzMgNDguODgtMjkuMzggNjMuNC05NC40IDMxLjctMTQxLjgtMS43NS0yLjYtMS45NS0yLjgtMi4zNy0yLjI1bS02Ni40NSA2NC44NWMtMTYuMDggMS41Ny0zMC4zMyA1LjgyLTQ0IDEzLjE3LTUuNDMgMi45LTEyLjYzIDcuNS0xMi42MyA4LjA4IDAgLjQ3IDIuNjggMy45MiA0Ljg3IDYuM2E1MS42IDUxLjYgMCAwIDAgMjguMTggMTUuMjNjMi45OC41NCAxMy44LjYyIDE2LjcuMTIgMjAuMi0zLjU4IDM1Ljk4LTE4IDQwLjktMzcuNC44My0zLjIuNzgtMy40LTEuMy0zLjgzLTkuMTItMS44Ny0yMy4xNy0yLjYtMzIuNzItMS42NyIvPjwvc3ZnPgo=";

export type HorizenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Horizen, brand colour #FECB17. */
export function HorizenLogo({ size = 48, alt = "Horizen", style, ...props }: HorizenLogoProps) {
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

export default HorizenLogo;
