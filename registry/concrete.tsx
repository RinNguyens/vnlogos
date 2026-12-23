// Concrete logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNvbmNyZXRlLWcwIiB4MT0iMCIgeDI9IjAiIHkxPSI0LjMiIHkyPSIyNDUuNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2Y2ZTE4OCIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNmNmRmN2MiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjZjdkZDcxIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2Y3ZGI2NSIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiNmOGQ5NTkiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmOGQ3NGUiLz48L2xpbmVhckdyYWRpZW50PjxjbGlwUGF0aCBpZD0iY29uY3JldGUtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0idXJsKCNjb25jcmV0ZS1nMCkiLz48ZyBjbGlwLXBhdGg9InVybCgjY29uY3JldGUtYykiPjxwYXRoIGQ9Ik03OC4xIDU2LjN2OC4zSDE3MnYtOC41aC00N2E4NjIgODYyIDAgMCAwLTQ2LjkuMm00MS43IDIzLjJBMzAuNSAzMC41IDAgMCAwIDk0IDEwNC4zYTUyOSA1MjkgMCAwIDAtLjMgNDAuMWMyLjIgMTguMiAxNiAyOSAzNS4xIDI3LjQgMTQtMS4yIDIzLjMtNy43IDI3LTE4LjcuOC0yLjQgMS4xLTIuMS00LjMtNC00LjctMS41LTQuNy0xLjYtNS40LjNhMTYgMTYgMCAwIDEtNC4yIDYuNmMtNS4xIDUuMi0xMy43IDcuMS0yMi41IDUuMS05LTItMTQuMy04LjctMTUuNS0xOS4yYTUxMSA1MTEgMCAwIDEgMC0zMi44cTEuOS0xNS4zIDE0LjctMTkuM2MzLS45IDEwLTEgMTMuMS0uMWEyMCAyMCAwIDAgMSAxNC43IDEzLjJjMCAuOS43LjggNS0uN2w0LjctMS43cS41LS41LTEuOS01LjVBMjggMjggMCAwIDAgMTMzIDc5LjVjLTMuOC0uNy05LjYtLjctMTMuMyAwTTc4IDE4Ni41djguMWg5NHYtOC4ybC00Ni45LS4xYy0zOCAwLTQ2LjggMC00Ni45LjMiLz48L2c+PC9zdmc+Cg==";

export type ConcreteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Concrete, brand colour #F7DB66. */
export function ConcreteLogo({ size = 48, alt = "Concrete", style, ...props }: ConcreteLogoProps) {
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

export default ConcreteLogo;
