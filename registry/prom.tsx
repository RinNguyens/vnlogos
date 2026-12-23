// Prom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM3LjEyIDM3IDE3NS43NSAxNzUuNzUiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0icHJvbS1nMCIgeDE9IjE1NS4zIiB4Mj0iMzguNiIgeTE9Ii0yNy40IiB5Mj0iLTYuOCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2UyZDU3NiIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNlNGJkN2EiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjZTc5YjdlIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2VhN2E4MyIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiNlZDU2ODgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlZTQzOGEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3Byb20tZzApIiBkPSJNMTI4LjEgMzcuM2MtMjQuNzcgMS4zNy00Ni44NSAxOS40LTUzLjIyIDQzLjUtMi4zMyA4LjgtMi40MyAyMC4xMi0uMjYgMjguNzMgMS4zIDUuMDkgNC44MSAxMy41NyA2LjYxIDE1Ljk0bC40NS42IDguMjItNS44MmMxMS42My04LjI1IDI2LjQtMTguNzUgMzEuOTgtMjIuNzUgNC41Mi0zLjI1IDYuMzctNC41NSAxNi40Mi0xMS42OGw2LjU1LTQuNjJjMS4yMy0uODggMy44My0yLjcgNS44LTQuMDhsOC42NS02LjFjMi44LTEuOTcgNS45OC00LjI1IDcuMDgtNS4wMmw5LjkyLTYuOThjLjUzLS4zNS45My0uNzUuOTUtLjg1IDAtLjEtLjc1LTEtMS42Ny0yLTEyLjQzLTEzLjI3LTI5LjA1LTE5LjktNDcuNDgtMTguODdtMzUuMDIgNDUuMjVjLTMuNzIgMi42Mi04LjY0IDYuMTItMTEgNy43N2wtNy43NCA1LjUzYy0xLjkzIDEuMzctNC44IDMuNC02LjM4IDQuNS0yLjY3IDEuODUtNi4wMyA0LjIyLTE2LjYyIDExLjc1YTQwMyA0MDMgMCAwIDEtNS42MyAzLjk3bC0zLjU1IDIuNWMtNC40IDMuMTMtMTEuNCA4LjA4LTE0LjQgMTAuMTVsLTIxLjkyIDE1LjRhMTA2IDEwNiAwIDAgMC0zLjkzIDIuODNjLS41LjQzLS41NyAyMC4zMi0uMjIgNTJsLjE1IDEzLjgzIDExLjI0LTcuNThhMjY4NCAyNjg0IDAgMCAwIDI0LjM4LTE2LjU4bDUuMjUtMy42MmMzLjk4LTIuNzMgMTkuNC0xMy41MyAyNS4xMy0xNy41NyA2LjU3LTQuNjYgMTYuMzUtMTEuOTEgMTguNzQtMTMuOTEgMTkuNTMtMTYuMzQgMjYuNjYtNDAuNDkgMTguODgtNjQuMDUtLjk3LTIuOTUtNC4yMi05Ljk3LTUuMTctMTEuMTVsLS40NS0uNTd6Ii8+PC9zdmc+Cg==";

export type PromLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Prom, brand colour #ED4F89. */
export function PromLogo({ size = 48, alt = "Prom", style, ...props }: PromLogoProps) {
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

export default PromLogo;
