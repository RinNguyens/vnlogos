// Civitai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEuMSAxLjE5IDE4LjIyIDIwLjgiPjx0aXRsZT5DaXZpdGFpPC90aXRsZT48bGluZWFyR3JhZGllbnQgaWQ9ImNpdml0YWktYSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIxMC4xNTYiIHkxPSIyMi40NSIgeDI9IjEwLjE1NiIgeTI9IjIuNDYxNCIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDI0KSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN0IwQTBBIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMkMwMjAyIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImNpdml0YWktYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIxMC4xNTYiIHkxPSIyMi40NSIgeDI9IjEwLjE1NiIgeTI9IjIuNDUiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCAyNCkiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0ZGM0IzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0MyMUExQSIvPjwvbGluZWFyR3JhZGllbnQ+PHBhdGggZD0iTTEuNSw2LjZ2MTBsOC43LDVsOC43LTV2LTEwbC04LjctNUwxLjUsNi42eiIgZmlsbD0idXJsKCNjaXZpdGFpLWEpIi8+PHBhdGggZD0iTTEwLjIsNC43bDUuOSwzLjRWMTVsLTUuOSwzLjRMNC4yLDE1VjguMSBMMTAuMiw0LjcgTTEwLjIsMS42bC04LjcsNXYxMGw4LjcsNWw4LjctNXYtMTBDMTguOCw2LjYsMTAuMiwxLjYsMTAuMiwxLjZ6IiBmaWxsPSJ1cmwoI2Npdml0YWktYikiLz48cGF0aCBkPSJNMTEuOCwxMi40bC0xLjcsMWwtMS43LTF2LTEuOWwxLjctMWwxLjcsMWgyLjFWOS4zbC0zLjgtMi4yTDYuNCw5LjN2NC4zbDMuOCwyLjJsMy44LTIuMnYtMS4ySDExLjh6IiBmaWxsPSIjZmZmIi8+PC9zdmc+";

export type CivitaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Civitai, brand colour #C21A1A. */
export function CivitaiLogo({ size = 48, alt = "Civitai", style, ...props }: CivitaiLogoProps) {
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

export default CivitaiLogo;
