// Google Meet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwMSI+PHRpdGxlPkdvb2dsZSBLZWVwPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1tZWV0LWEiIHgxPSIxMjguOCIgeDI9IjIyNy4yIiB5MT0iMTA0LjQ0IiB5Mj0iMTA0LjQ0IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y2YTEwMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmYmUwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtbWVldC1lIiB4MT0iMTM2LjIyIiB4Mj0iNzguNSIgeTE9IjkxLjMyIiB5Mj0iOTEuMTkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4xNSIgc3RvcC1jb2xvcj0iI2ZmYjVlOCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZGJmNSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9Imdvb2dsZS1tZWV0LWIiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgtMTU5LjcyNSAwIDAgLTEzNS44NTIgMTYwLjMyNSA5NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4xNSIgc3RvcC1jb2xvcj0iI2ZmZTkyMSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZlYzcwMCIvPjwvcmFkaWFsR3JhZGllbnQ+PGZpbHRlciBpZD0iZ29vZ2xlLW1lZXQtYyIgd2lkdGg9IjE2NiIgaGVpZ2h0PSIxODAiIHg9IjQ1LjkxIiB5PSI4IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVCbGVuZCBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJCYWNrZ3JvdW5kSW1hZ2VGaXgiIHJlc3VsdD0ic2hhcGUiLz48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJlZmZlY3QxX2ZvcmVncm91bmRCbHVyXzM3NTg0XzkzMzgiIHN0ZERldmlhdGlvbj0iMTQiLz48L2ZpbHRlcj48L2RlZnM+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTExLjYzNiAtMzkuMjczKXNjYWxlKDEuNDU0NTQpIj48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS1tZWV0LWEpIiBkPSJNMTEwLjAxNSAxMDguODhjLTYuODI5LTQuNzE4LTYuOTIxLTE0Ljc3OC0uMTc5LTE5LjYyTDE2NSA0OS42NDNjNy45NC01LjcwMSAxOS0uMDM4IDE5IDkuNzM3djc3Ljc1NWMwIDkuNjc1LTEwLjg2MSAxNS4zNTktMTguODIxIDkuODU5eiIvPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLW1lZXQtYikiIGQ9Ik04IDcxYzAtMjQuMyAxOS43LTQ0IDQ0LTQ0aDY0YzExLjA0NiAwIDIwIDguOTU0IDIwIDIwdjk4YzAgMTEuMDQ2LTguOTU0IDIwLTIwIDIwSDI4Yy0xMS4wNDYgMC0yMC04Ljk1NC0yMC0yMHoiLz48ZyBmaWx0ZXI9InVybCgjZ29vZ2xlLW1lZXQtYykiIG1hc2s9InVybCgjZ29vZ2xlLW1lZXQtZCkiPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLW1lZXQtZSkiIGQ9Im03My45MDYgOTkuMTk4IDExMC02My4xOTh2MTI0eiIvPjwvZz48Y2lyY2xlIGN4PSIzOCIgY3k9IjEzNSIgcj0iMTQiIGZpbGw9IiNmZmYiLz48L2c+PG1hc2sgaWQ9Imdvb2dsZS1tZWV0LWQiIHdpZHRoPSIxMjkiIGhlaWdodD0iMTM4IiB4PSI4IiB5PSIyNyIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgc3R5bGU9Im1hc2stdHlwZTpsdW1pbmFuY2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04IDcxYzAtMjQuMyAxOS43LTQ0IDQ0LTQ0aDY0YzExLjA0NiAwIDIwIDguOTU0IDIwIDIwdjk4YzAgMTEuMDQ2LTguOTU0IDIwLTIwIDIwSDI4Yy0xMS4wNDYgMC0yMC04Ljk1NC0yMC0yMHoiLz48L21hc2s+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS41MyAyLjEzIDAgNy43NWg1LjUzem0uMzk4IDB2NS42Mmg3LjYwOHYzLjY1bDUuNDctNC40NWMtLjAxNC0xLjIyLjAzMS0yLjI1LS4wMjUtMy40Ni0uMTQ4LTEuMDktMS4yODctMS40Ny0yLjIzNi0xLjM2ek0yMy4xIDQuMzJjLS44MDIuMjk1LTEuMzU4Ljk5NS0yLjA0NyAxLjQ5LTIuNTA2IDIuMDUtNC45ODIgNC4xMi03LjQ2OCA2LjE5IDMuMDI1IDIuNTkgNi4wNCA1LjE4IDkuMDY1IDcuNzYgMS4yMTguNjcxIDEuNDI4LS44MTQgMS4zMjgtMS42NHYtMTNhLjgzLjgzIDAgMCAwLS44NzctLjgyNXpNLjAzOCA4LjE1djcuN2g1LjUzdi03Ljd6bTEzLjU3NyA4LjFINi4wMDh2NS42MmMzLjg2NC0uMDA2IDcuNzM3LjAxMSAxMS41OC0uMDA5IDEuMDItLjA3IDEuNjE4LTEuMTIgMS40NjgtMi4wN3YtMi41MWwtNS40Ny00LjY4djMuNjV6bS0xMy41NzcgMGMuMDIgMS40NC0uMDQxIDIuODguMDMzIDQuMzEuMTYyLjk0OCAxLjE1OCAxLjQzIDIuMDQ3IDEuMzFoMy40NjR2LTUuNjJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleMeetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Meet, brand colour #00897B. */
export function GoogleMeetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Meet", style, ...props }: GoogleMeetLogoProps) {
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

export default GoogleMeetLogo;
