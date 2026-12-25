// Apache Airflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjQzIC0wLjUxIDM2Ljc1IDM2Ljc1Ij48dGl0bGU+QXBhY2hlIEFpcmZsb3c8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMTdjZWUiIGQ9Im0uODYgMzUuMzkgMTYuOTEtMTcuMzRhLjMuMyAwIDAgMCAuMDQtLjRjLTEuMDMtMS40My0yLjkyLTEuNjgtMy42My0yLjY1LTIuMDgtMi44Ni0yLjYxLTQuNDctMy41LTQuMzdhLjMuMyAwIDAgMC0uMTcuMDhsLTYuMSA2LjI3Qy44OCAyMC41OC4zNyAyOC41LjI4IDM1LjE1YzAgLjMuMzYuNDUuNTcuMjQiLz48cGF0aCBmaWxsPSIjMDBhZDQ2IiBkPSJNMzUuNDcgMzQuOTYgMTguMTQgMTguMDVhLjMuMyAwIDAgMC0uNC0uMDRjLTEuNDQgMS4wMy0xLjY5IDIuOTItMi42NSAzLjYzLTIuODYgMi4wOC00LjQ4IDIuNjEtNC4zOCAzLjVhLjMuMyAwIDAgMCAuMDkuMTdsNi4yNiA2LjFjMy42IDMuNTIgMTEuNTQgNC4wMyAxOC4xOCA0LjEyLjMgMCAuNDUtLjM2LjIzLS41NyIvPjxwYXRoIGZpbGw9IiMwNGQ2NTkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE3LjA2IDMxLjQyYy0xLjk3LTEuOTItMi44OC01LjcyLjktMTMuNTUtNi4xNCAyLjc0LTguMjkgNi4zNC03LjIzIDcuMzd6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjMDBjN2Q0IiBkPSJNMzUuMDUuMzUgMTguMTMgMTcuNjhhLjMuMyAwIDAgMC0uMDMuNGMxLjAyIDEuNDQgMi45MiAxLjY5IDMuNjIgMi42NSAyLjA5IDIuODYgMi42MiA0LjQ4IDMuNTEgNC4zOGEuMy4zIDAgMCAwIC4xNi0uMDlsNi4xMS02LjI2YzMuNTItMy42IDQuMDItMTEuNTQgNC4xMS0xOC4xOGEuMzMuMzMgMCAwIDAtLjU3LS4yMyIvPjxwYXRoIGZpbGw9IiMxMWUxZWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMxLjUgMTguNzZjLTEuOTIgMS45Ny01LjcxIDIuODgtMTMuNTUtLjkgMi43NCA2LjE0IDYuMzUgOC4yOSA3LjM4IDcuMjN6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjZTQzOTIxIiBkPSJtLjQzLjc4IDE3LjM0IDE2LjlhLjMuMyAwIDAgMCAuNC4wNGMxLjQzLTEuMDIgMS42OC0yLjkyIDIuNjUtMy42MyAyLjg2LTIuMDggNC40Ny0yLjYgNC4zNy0zLjVhLjMuMyAwIDAgMC0uMDgtLjE2bC02LjI2LTYuMTFDMTUuMjUuOCA3LjMuMy42Ni4yYS4zMy4zMyAwIDAgMC0uMjQuNTciLz48cGF0aCBmaWxsPSIjZmY3NTU3IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOC44NSA0LjMyYzEuOTYgMS45MiAyLjg3IDUuNzItLjkgMTMuNTUgNi4xMy0yLjc0IDguMjgtNi4zNCA3LjIzLTcuMzh6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjMGNiNmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00LjQgMTYuOThjMS45Mi0xLjk3IDUuNzItMi44OCAxMy41NS44OS0yLjc0LTYuMTMtNi4zNC04LjI4LTcuMzctNy4yM3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiM0YTQ4NDgiIGQ9Ik0xNy45NyAxOC42MmEuNzYuNzYgMCAxIDAtLjAyLTEuNTEuNzYuNzYgMCAwIDAgLjAyIDEuNTEiLz48L3N2Zz4K";

export type ApacheAirflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Apache Airflow, brand colour #00C7D4. */
export function ApacheAirflowLogo({ size = 48, alt = "Apache Airflow", style, ...props }: ApacheAirflowLogoProps) {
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

export default ApacheAirflowLogo;
