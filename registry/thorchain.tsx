// THORChain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRob3JjaGFpbi1nMCIgeDE9IjQuNSIgeDI9IjI0NS44IiB5MT0iMCIgeTI9IjAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwMWNkZmQiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjMGJkN2U5Ii8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iIzE1ZTBkNiIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiMxZmVhYzIiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjMjhmNGFlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzJmZTliIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9InRob3JjaGFpbi1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI3Rob3JjaGFpbi1nMCkiLz48ZyBjbGlwLXBhdGg9InVybCgjdGhvcmNoYWluLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjAxIDMxLTkuMiA0LTEwLjIgNC40LTQuMiAxLjktMTYgNy00IDEuNy00LjMgMS45LTQuMiAxLjktMTMuMiA1LjctMyAxLjMtNS4yIDIuMy0zLjEgMS40LTQgMS43LTEwIDQuNC00LjMgMS45LTQgMS44LTMuMSAxLjMtNS43IDIuOGMtLjguOC0uNiAxIDMuMiA1bDExLjUgMTIgMjQuNiAyNS41Yy40IDAgMS44LTEuNyA4LjItOS44bDQuMi01LjQgNC41LTUuOCA0LjktNi4zIDYuOC04LjcgNy04LjcgNy43LTEwIDQtNS4yIDEyLjYtMTYgNS02LjQgNC40LTUuNWMxLjMtMS43LjgtMy0uOS0yLjNtLTY5LjUgOTEuOWExOTUgMTk1IDAgMCAwLTExLjQgMTIuN2wtOC41IDkuNy02LjEgNy0xMS42IDEzLTUuMSA2TDgwIDE4MWwtNS40IDYuMS00LjggNS42TDQ4IDIxNy42cS0uNCAxLjIuNiAxLjRjLjQgMCA3LTIuOCAxMS4zLTQuN2w0LTEuOCA0LjItMS45IDQuMy0xLjggOS43LTQuMyAzLjItMS40IDUuMi0yLjMgMy0xLjNjMS0uNCAyLjUtMSAzLjEtMS40bDQuMy0xLjggMTAuMi00LjYgOC4zLTMuNiA0LjItMS44IDQuMy0yIDQuMi0xLjggNS44LTIuNSA4LjUtMy43IDQuMi0yIDQuMy0xLjggMTMuMS01LjdjNC44LTIgNS0yLjIgMy42LTMuOWE5MTQgOTE0IDAgMCAwLTIxLjctMjMgNDgyIDQ4MiAwIDAgMC0xNi44LTE3LjVjLS42LS4yLS44LS4yLTEuNi41Ii8+PC9nPjwvc3ZnPgo=";

export type ThorchainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** THORChain, brand colour #11DCDD. */
export function ThorchainLogo({ size = 48, alt = "THORChain", style, ...props }: ThorchainLogoProps) {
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

export default ThorchainLogo;
