// Yandex 360 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjIwMi4zNzEgMCA2MCA2MCI+PHBhdGggZmlsbD0idXJsKCN5YW5kZXgtMzYwLWEpIiBkPSJNMjMyLjM3MSA2MGMxNi41NjkgMCAzMC0xMy40MzEgMzAtMzAgMC0xNi41NjgtMTMuNDMxLTMwLTMwLTMwLTE2LjU2OCAwLTMwIDEzLjQzMi0zMCAzMCAwIDE2LjU2OSAxMy40MzIgMzAgMzAgMzAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjMyLjM3MiA0Ny40YzUuNjMzIDAgMTAuMi03Ljc5IDEwLjItMTcuNHMtNC41NjctMTcuNC0xMC4yLTE3LjQtMTAuMiA3Ljc5LTEwLjIgMTcuNCA0LjU2NyAxNy40IDEwLjIgMTcuNCIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTIxMy4yNDYgMTYuMmMtMy4wMjgtLjE1Ni02LjY3NiA2LjE3OS02LjY3NiAxMy43OTdzMy42NDggMTMuOTUzIDYuNjc2IDEzLjc5N2MzLjAwMi0uMTU1IDQuNzI0LTYuMTc4IDQuNzI0LTEzLjc5NyAwLTcuNjE4LTEuNzIyLTEzLjY0LTQuNzI0LTEzLjc5N20zOC4yNSAyNy41OTRjMy4wMjcuMTU2IDYuNjc1LTYuMTc4IDYuNjc1LTEzLjc5NyAwLTcuNjE4LTMuNjQ4LTEzLjk1My02LjY3NS0xMy43OTctMy4wMDIuMTU2LTQuNzI1IDYuMTc5LTQuNzI1IDEzLjc5N3MxLjcyMyAxMy42NDIgNC43MjUgMTMuNzk3IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9InlhbmRleC0zNjAtYSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDAgMzguNCAtNDkuODU4MiAwIDIzMi4zNzEgMjEuNikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmY5YTZmIi8+PHN0b3Agb2Zmc2V0PSIuNjEiIHN0b3AtY29sb3I9IiNmZjY0MjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjU4MWUiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIwMi4zNzEgMCA2MCA2MCI+PGRlZnM+PG1hc2sgaWQ9InlhbmRleC0zNjAtbW9uby1jdXQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjIwMi4zNzEiIHk9IjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGcgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIzMi4zNzEgNjBjMTYuNTY5IDAgMzAtMTMuNDMxIDMwLTMwIDAtMTYuNTY4LTEzLjQzMS0zMC0zMC0zMC0xNi41NjggMC0zMCAxMy40MzItMzAgMzAgMCAxNi41NjkgMTMuNDMyIDMwIDMwIDMwIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTIzMi4zNzIgNDcuNGM1LjYzMyAwIDEwLjItNy43OSAxMC4yLTE3LjRzLTQuNTY3LTE3LjQtMTAuMi0xNy40LTEwLjIgNy43OS0xMC4yIDE3LjQgNC41NjcgMTcuNCAxMC4yIDE3LjQiLz48cGF0aCBmaWxsPSIjMDAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMTMuMjQ2IDE2LjJjLTMuMDI4LS4xNTYtNi42NzYgNi4xNzktNi42NzYgMTMuNzk3czMuNjQ4IDEzLjk1MyA2LjY3NiAxMy43OTdjMy4wMDItLjE1NSA0LjcyNC02LjE3OCA0LjcyNC0xMy43OTcgMC03LjYxOC0xLjcyMi0xMy42NC00LjcyNC0xMy43OTdtMzguMjUgMjcuNTk0YzMuMDI3LjE1NiA2LjY3NS02LjE3OCA2LjY3NS0xMy43OTcgMC03LjYxOC0zLjY0OC0xMy45NTMtNi42NzUtMTMuNzk3LTMuMDAyLjE1Ni00LjcyNSA2LjE3OS00LjcyNSAxMy43OTdzMS43MjMgMTMuNjQyIDQuNzI1IDEzLjc5NyIgY2xpcC1ydWxlPSJldmVub2RkIi8+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJ5YW5kZXgtMzYwLWEiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgwIDM4LjQgLTQ5Ljg1ODIgMCAyMzIuMzcxIDIxLjYpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iLjYxIiBzdG9wLWNvbG9yPSIjZmZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmZmIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMjAyLjM3MSIgeT0iMCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjeWFuZGV4LTM2MC1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type Yandex360LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Yandex 360, brand colour #FF9A6F. */
export function Yandex360Logo({ size = 48, variant = "icon", color = "currentColor", alt = "Yandex 360", style, ...props }: Yandex360LogoProps) {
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

export default Yandex360Logo;
