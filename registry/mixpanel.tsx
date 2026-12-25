// Mixpanel logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ODU2ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuOTY3IDkuOTk2aDMuMDUzYy0uNzYzLS40NzctMS4wNDgtMS4xNDUtMS40MzEtMi4zODRMNy40NDMgMy4zNjZDNi45MTkgMS40NTggNi40OS41NTEgNC4zOS41NTFILjAwNHYxLjE0NWguNjIxYzEuMjg2IDAgMS40MzEuNDc3IDEuODE0IDEuOTA4TDMuNDQgNy4zMjZjLjUyNCAxLjgxNCAxLjMzNyAyLjY3IDMuNTMgMi42N3ptNy4wNiAwaDMuMDUzYzIuMTk0IDAgMi45NTYtLjg2IDMuNDg0LTIuNjdsMS4wMDEtMy43MjJjLjM4Mi0xLjQzMS41Ny0xLjkwOCAxLjgxNC0xLjkwOEgyNFYuNTUxaC00LjM0Yy0yLjE0NiAwLTIuNTc2Ljg2LTMuMDUzIDIuODE1bC0xLjE0NSA0LjI0NmMtLjM4NCAxLjI4Ni0uNjczIDEuOTA3LTEuNDM1IDIuMzg0bS00LjAwNyA0LjAwOGg0LjAwN1Y5Ljk5NkgxMC4wMnpNMCAyMy40NDloNC4zOWMyLjEgMCAyLjUyOS0uOTA3IDMuMDUzLTIuODE1bDEuMTQ2LTQuMjQ2Yy4zODMtMS4yMzkuNjY4LTEuOTA3IDEuNDMxLTIuMzg0SDYuOTY3Yy0yLjE5NCAwLTMuMDA3Ljg2LTMuNTMxIDIuNjdsLTEuMDAxIDMuNzIyYy0uMzgzIDEuNDMxLS41MjQgMS45MDctMS44MTQgMS45MDdIMHptMTkuNjUgMGg0LjM0M3YtMS4xNDZoLS42MjJjLTEuMjM5IDAtMS40MzEtLjQ3Ni0xLjgxNC0xLjkwN2wtMS4wMDEtMy43MjJjLS41MjQtMS44MTQtMS4yODYtMi42Ny0zLjQ4My0yLjY3aC0zLjA0NmMuNzYyLjQ3NyAxLjA0MSAxLjA5OCAxLjQyNCAyLjM4NGwxLjE0NSA0LjI0NmMuNDc3IDEuOTU1LjkwNyAyLjgxNSAzLjA1NCAyLjgxNSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0Ny42IiBoZWlnaHQ9IjQ3LjYiIGZpbGw9Im5vbmUiIGFyaWEtbGFiZWw9Ik1peHBhbmVsIiByb2xlPSJpbWciIHZpZXdCb3g9IjEuMiAtMSA0Ny42IDQ3LjYiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNC45NDcgMTkuMDc0aDYuMTE5Yy0xLjUyOC0uOTU2LTIuMS0yLjI5NS0yLjg2OC00Ljc4bC0yLjI5NS04LjUwOEMxNC44NTMgMS45NjMgMTMuOTkuMTQ2IDkuNzg0LjE0NkguOTk0VjIuNDRoMS4yNDVjMi41NzggMCAyLjg2Ny45NTYgMy42MzUgMy44MjNsMi4wMDYgNy40NTljMS4wNSAzLjYzNSAyLjY3OSA1LjM1MSA3LjA3NCA1LjM1MXptMTQuMTU3IDBoNi4xMTFjNC4zOTYgMCA1LjkyMy0xLjcyMyA2Ljk4LTUuMzUxbDIuMDA3LTcuNDU5Yy43NjctMi44NjcgMS4xNDQtMy44MjMgMy42MzUtMy44MjNoMS4yNDVWLjE0NmgtOC42OTZjLTQuMzAyIDAtNS4xNjQgMS43MjMtNi4xMiA1LjY0bC0yLjI5NSA4LjUwOWMtLjc2NyAyLjU3OC0xLjM0IDMuODIzLTIuODY3IDQuNzhtLTguMDM4IDguMDIzaDguMDM4di04LjAyM2gtOC4wMzh6TS45OTMgNDYuMDI2aDguNzkxYzQuMjA3IDAgNS4wNjktMS44MTggNi4xMTktNS42NDFsMi4yOTUtOC41MDhjLjc2OC0yLjQ4NCAxLjM0LTMuODI0IDIuODY4LTQuNzhoLTYuMTE5Yy00LjM5NSAwLTYuMDI1IDEuNzI0LTcuMDc1IDUuMzUybC0yLjAwNSA3LjQ1OGMtLjc2OCAyLjg2OC0xLjA1IDMuODI0LTMuNjM2IDMuODI0SC45OTN6bTM5LjM3OCAwaDguNjk3VjQzLjczaC0xLjI0NmMtMi40ODQgMC0yLjg2Ny0uOTU1LTMuNjM1LTMuODIzbC0yLjAwNi03LjQ1OGMtMS4wNS0zLjYzNS0yLjU3OC01LjM1Mi02Ljk4LTUuMzUyaC02LjA5N2MxLjUyOC45NTYgMi4wNzggMi4yMDIgMi44NDUgNC43OGwyLjI5NiA4LjUwOGMuOTU2IDMuOTE4IDEuODE3IDUuNjQgNi4xMTkgNS42NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi45NyAxMGgzLjA1Yy0uNzYtLjQ4LTEuMDUtMS4xNS0xLjQzLTIuMzlMNy40NCAzLjM3QzYuOTIgMS40NiA2LjUuNTUgNC40LjU1SDBWMS43aC42MmMxLjMgMCAxLjQ0LjQ3IDEuODIgMS45bDEgMy43M0MzLjk2IDkuMTQgNC43OCAxMCA2Ljk3IDEwbTcuMDYgMGgzLjA1YzIuMiAwIDIuOTYtLjg2IDMuNDgtMi42N2wxLTMuNzNjLjM5LTEuNDMuNTgtMS45IDEuODItMS45SDI0Vi41NWgtNC4zNGMtMi4xNSAwLTIuNTguODYtMy4wNSAyLjgyTDE1LjQ2IDcuNmMtLjM4IDEuMjktLjY3IDEuOS0xLjQzIDIuMzltLTQuMDEgNGg0di00aC00ek0wIDIzLjQ1aDQuMzljMi4xIDAgMi41My0uOSAzLjA1LTIuODJMOC42IDE2LjRjLjM4LTEuMjQuNjctMS45IDEuNDMtMi4zOUg2Ljk3Yy0yLjIgMC0zLjAxLjg2LTMuNTMgMi42N2wtMSAzLjczYy0uMzkgMS40My0uNTMgMS45LTEuODIgMS45SDB6bTE5LjY1IDBoNC4zNFYyMi4zaC0uNjJjLTEuMjQgMC0xLjQzLS40Ny0xLjgxLTEuOWwtMS0zLjczYy0uNTMtMS44MS0xLjI5LTIuNjctMy40OS0yLjY3aC0zLjA0Yy43Ni40OCAxLjA0IDEuMSAxLjQyIDIuMzlsMS4xNSA0LjI0Yy40NyAxLjk2LjkgMi44MiAzLjA1IDIuODIiLz48L3N2Zz4K\") center / contain no-repeat";

export type MixpanelLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mixpanel, brand colour #7856FF. */
export function MixpanelLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mixpanel", style, ...props }: MixpanelLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MixpanelLogo;
