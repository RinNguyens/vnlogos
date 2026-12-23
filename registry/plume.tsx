// Plume logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBsdW1lLWcwIiB4MT0iMCIgeDI9IjAiIHkxPSI0IiB5Mj0iMjQ1LjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMzNDM0MzQiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjMmIyYjJiIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iIzIzMjMyMyIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiMxYjFiMWIiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjMTMxMzEzIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGIwYjBiIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9InBsdW1lLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9InVybCgjcGx1bWUtZzApIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3BsdW1lLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI5LjggNjNjLS42LjUtLjYuOC0uNiAyNS4yIDAgMjYuNSAwIDI1LjYgMS4yIDI1LjIuMyAwIDExLjctMTEuMyAyNS4zLTI1IDIzLTIzIDI0LjgtMjQuOSAyNC42LTI1LjRsLS4zLS41aC0yNWMtMjQuNSAwLTI0LjggMC0yNS4zLjVNMTA4IDc5LjdsLTExLjcgMTJjLS40LjgtLjQgNTQuMyAwIDU0LjdxLjMuMy43LjNhNTcwIDU3MCAwIDAgMCAyMy40LTIzLjNjLjMtLjcuMy00LjMuMy0yNy43IDAtMjcuOSAwLTI3LjQtMS0yNy40LS4yIDAtNS41IDUuMS0xMS43IDExLjRtNTMuNiAxNC42Yy0xMy43IDEzLjctMjUgMjUtMjUgMjUuMy0uNCAxLjItMS4zIDEuMiAyNS4yIDEuMmgyNC43bC41LS43Yy41LS43LjUtLjcuNS0yNS40VjcwbC0uNS0uM2MtLjUtLjItMi40IDEuNi0yNS40IDI0LjZtLTg3IDE4LjhhMjQ5IDI0OSAwIDAgMC0xMS44IDEyLjJjLS4yLjUtLjMgOS40LS4zIDI3LjYgMCAyNy41IDAgMjcuMyAxIDI3LjMuNSAwIDIzLTIyLjUgMjMuNS0yMy42LjUtMSAuNS0yLjIuNS0yNy43IDAtMjcuOCAwLTI3LjQtMS0yNy40LS4yIDAtNS42IDUuMi0xMiAxMS41bTUxLjYgMTYuOWMtMS40LjktMjMgMjIuNS0yMyAyMyAwIDEtLjMgMSAyNy41IDEgMjMuNCAwIDI3IDAgMjcuNy0uNCAxLS40IDIzLjMtMjIuOCAyMy4zLTIzLjQgMC0xIC40LTEtMjcuNC0xaC0yN3ptLTMyLjYgMzIuOWMtMSAuMy0yMy44IDIzLTIzLjggMjMuNyAwIC45LS4yLjkgMjcuNC45cTI3IDAgMjcuNS0uM2MuOS0uMyAyMy44LTIzLjIgMjMuOC0yMy43cTAtLjUtLjUtLjdjLS44LS41LTUzLjEtLjQtNTQuNCAwIi8+PC9nPjwvc3ZnPgo=";

export type PlumeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Plume, brand colour #2A2A2A. */
export function PlumeLogo({ size = 48, alt = "Plume", style, ...props }: PlumeLogoProps) {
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

export default PlumeLogo;
