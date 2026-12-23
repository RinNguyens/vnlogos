// Nesa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMxLjI1IDMxLjI1IDE4Ny41IDE4Ny41Ij48cGF0aCBmaWxsPSIjMmEyMTNlIiBkPSJNOTcuNTUgMzEuNzdjLTQuMjcuMzUtNS42Ny41NS03LjEyIDEuMDgtMSAuMzUtMy4yMyAxLjAzLTQuOTggMS41My0yLjM3LjY0LTQuMSAxLjM0LTcgMi44NC01LjcyIDIuOTUtNi4xMiAzLjItOC42IDUuMjVhMTM2IDEzNiAwIDAgMS0zLjcgMyAzMyAzMyAwIDAgMC01LjQ3IDUuODhjLS40LjU1LTEuNSAxLjg1LTIuNCAyLjkyLTIuMzUgMi43My02LjQ1IDEwLjY1LTcuNTUgMTQuNjEtLjQgMS41LTEgMy40Mi0xLjMzIDQuMjQtLjggMi4wMy0uODIgMi4yMy0xLjQgOC41LS42NSA3LjIzLS43NyA1OC45OC0uMTUgNjAuNS42NSAxLjU2LS4wNyAxLjUgMTguMTUgMS41IDE4LjM1IDAgMTcuODMuMDYgMTguNDUtMS41NS4yLS41LjMtOC45Mi4zOC0yOS4xOWwuMDctMjguNS43LTMuMTNjMS42OC03LjQ4IDQuMS05Ljg3IDExLjkzLTExLjhsMi4zNS0uNTdoNTAuNWwyLjUuNjdjNC40MiAxLjE3IDUuMjIgMS41NSA3LjI0IDMuNTVhMTQgMTQgMCAwIDEgMy44MyA2LjRjMS4yMyA0Ljg1IDEuMTUtLjMgMS4zIDcxLjI3LjEgNTguNTMuMTggNjYuNDUuNSA2Ni44NS45MyAxLjEzIDEuMTMgMS4xMyAxOC4xMyAxLjEzIDE3Ljk3IDAgMTcuNTcuMDMgMTguMjQtMS42LjMzLS43Ny4zOC05LjMzLjM4LTY1LjM4IDAtNjIuNTItLjAyLTY0LjY1LS41LTcwLjA1LS41Ny02LjM3LS42LTYuNTUtMS40LTguNi0uMzItLjgyLS45Mi0yLjc0LTEuMzItNC4yNC0xLjEtMy45Ni01LjItMTEuODgtNy41NS0xNC42MS0uOS0xLjA3LTItMi4zNy0yLjQtMi45MmEzMyAzMyAwIDAgMC01LjQ4LTUuODhjLS43Ny0uNTktMi40NS0xLjk1LTMuNy0zLTIuNDctMi4wNS0yLjg3LTIuMy04LjYyLTUuMjVhMzQgMzQgMCAwIDAtNy43NS0zLjEgNjIgNjIgMCAwIDEtNC44NS0xLjVjLS42LS4yNC0zLjEtLjU1LTctLjg3LTguNTgtLjctNDUuOTgtLjctNTQuMzguMDJNNjQuNTggMTU3LjI1bC0xNS41OC4xMy0uNjcuNjktLjcxLjY4LS4wNyAyOC43NWMtLjA3IDMxLjkzLS4xNSAzMC4xOCAxLjU1IDMwLjg4IDEuNDUuNjIgMzIuOTMuNTUgMzQuMTUtLjA4IDEuNTgtLjc3IDEuNS45OCAxLjUtMzAuNTJ2LTI4LjgzbC0uODUtLjg1Yy0uNzItLjcyLTEuMDItLjg1LTEuOTctLjg1LS42MyAwLTEuMjgtLjAzLTEuNDgtLjA3LS4xNy0uMDMtNy4zMyAwLTE1Ljg3LjA3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMxLjI1IDMxLjI1IDE4Ny41IDE4Ny41Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik05Ny41NSAzMS43N2MtNC4yNy4zNS01LjY3LjU1LTcuMTIgMS4wOC0xIC4zNS0zLjIzIDEuMDMtNC45OCAxLjUzLTIuMzcuNjQtNC4xIDEuMzQtNyAyLjg0LTUuNzIgMi45NS02LjEyIDMuMi04LjYgNS4yNWExMzYgMTM2IDAgMCAxLTMuNyAzIDMzIDMzIDAgMCAwLTUuNDcgNS44OGMtLjQuNTUtMS41IDEuODUtMi40IDIuOTItMi4zNSAyLjczLTYuNDUgMTAuNjUtNy41NSAxNC42MS0uNCAxLjUtMSAzLjQyLTEuMzMgNC4yNC0uOCAyLjAzLS44MiAyLjIzLTEuNCA4LjUtLjY1IDcuMjMtLjc3IDU4Ljk4LS4xNSA2MC41LjY1IDEuNTYtLjA3IDEuNSAxOC4xNSAxLjUgMTguMzUgMCAxNy44My4wNiAxOC40NS0xLjU1LjItLjUuMy04LjkyLjM4LTI5LjE5bC4wNy0yOC41LjctMy4xM2MxLjY4LTcuNDggNC4xLTkuODcgMTEuOTMtMTEuOGwyLjM1LS41N2g1MC41bDIuNS42N2M0LjQyIDEuMTcgNS4yMiAxLjU1IDcuMjQgMy41NWExNCAxNCAwIDAgMSAzLjgzIDYuNGMxLjIzIDQuODUgMS4xNS0uMyAxLjMgNzEuMjcuMSA1OC41My4xOCA2Ni40NS41IDY2Ljg1LjkzIDEuMTMgMS4xMyAxLjEzIDE4LjEzIDEuMTMgMTcuOTcgMCAxNy41Ny4wMyAxOC4yNC0xLjYuMzMtLjc3LjM4LTkuMzMuMzgtNjUuMzggMC02Mi41Mi0uMDItNjQuNjUtLjUtNzAuMDUtLjU3LTYuMzctLjYtNi41NS0xLjQtOC42LS4zMi0uODItLjkyLTIuNzQtMS4zMi00LjI0LTEuMS0zLjk2LTUuMi0xMS44OC03LjU1LTE0LjYxLS45LTEuMDctMi0yLjM3LTIuNC0yLjkyYTMzIDMzIDAgMCAwLTUuNDgtNS44OGMtLjc3LS41OS0yLjQ1LTEuOTUtMy43LTMtMi40Ny0yLjA1LTIuODctMi4zLTguNjItNS4yNWEzNCAzNCAwIDAgMC03Ljc1LTMuMSA2MiA2MiAwIDAgMS00Ljg1LTEuNWMtLjYtLjI0LTMuMS0uNTUtNy0uODctOC41OC0uNy00NS45OC0uNy01NC4zOC4wMk02NC41OCAxNTcuMjVsLTE1LjU4LjEzLS42Ny42OS0uNzEuNjgtLjA3IDI4Ljc1Yy0uMDcgMzEuOTMtLjE1IDMwLjE4IDEuNTUgMzAuODggMS40NS42MiAzMi45My41NSAzNC4xNS0uMDggMS41OC0uNzcgMS41Ljk4IDEuNS0zMC41MnYtMjguODNsLS44NS0uODVjLS43Mi0uNzItMS4wMi0uODUtMS45Ny0uODUtLjYzIDAtMS4yOC0uMDMtMS40OC0uMDctLjE3LS4wMy03LjMzIDAtMTUuODcuMDciLz48L3N2Zz4K\") center / contain no-repeat";

export type NesaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nesa, brand colour #2A213E. */
export function NesaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nesa", style, ...props }: NesaLogoProps) {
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

export default NesaLogo;
