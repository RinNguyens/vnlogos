// LlamaIndex logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yLjIxIC0yLjIxIDExMy42NCAxMTMuNjQiPjx0aXRsZT5MbGFtYUluZGV4PC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImxsYW1haW5kZXgtYSIgeDE9IjIwLjkyIiB4Mj0iODguMjkiIHkxPSIwIiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZlYTEzYyIvPjxzdG9wIG9mZnNldD0iLjMzIiBzdG9wLWNvbG9yPSIjZmU4MGM2Ii8+PHN0b3Agb2Zmc2V0PSIuNjciIHN0b3AtY29sb3I9IiM3MzkxZmQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2M2RmZmEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMCAwaDEwOS4yMXYxMDkuMjFIMHoiLz48cGF0aCBmaWxsPSJ1cmwoI2xsYW1haW5kZXgtYSkiIGQ9Im0yOC4xIDI4LjcyLTUuNzgtMS44NGMtLjYyLS4yLTEuNC0uOC0xLjQtMS40NXYtMi42YzAtLjYxLjYzLTEuMiAxLjI1LTEuMjRsNC40NC0uNGMuNi0uMDUgMS4xNC0uOCAxLjE0LTEuNTUtLjM0LTIuNC0xLjktNS45OS0uNi01Ljk5LjkgMCAyLjYgNC42IDIuOTUgNC42cy44LTQuMSAxLjYtNC4xYzMuMy4xIDguMzggOS4zOCA4LjYzIDE4Ljk3LjEyIDQuNzkgMS44NSAxMC42MyAzLjM1IDEwLjYzIDUuOTkgMCAxNy45Ni4yIDIzLjI1IDEuNSAzLjYuODcgOC44OSA0LjczIDExLjQ4IDQuMTMgMi4zLS41NCAzLjMtMS43IDUuNS0xLjcgMi4wOSAwIDQuMzggNSA0LjM4IDcuOCAwIDMuNTktMy45NCA0LjE5LTMuOTQgNi4xOCAwIDUgLjMgNC45LjMgOC44OS4wNSA0LjE5IDEuNiA5LjQ4IDEuNiAxMy4wNyAwIDMuNi0uOSA4LjM1LTEuNCAxMS45NEg4MC4yYy0uMi0xLjEuNi0yLjQ2IDEuOS0yLjk1LjQtMi42IDMuMzktNy40LTYuMy0xMi43OC43IDMgMS4xIDkuNjQtMi40OSAxNS43M2gtNS4zOWMtLjI1LTEuMi43LTIuMSAxLjktMi41NiAzLjYtMS40IDMuNzktOC42OCAyLjYtOS41OC0zLjYtMi43LTQuOS01LjE5LTMuOS0xMS4wOC02Ljg5IDIuNS05LjU4IDEuODUtMTQuNTcgMS42NS0xLjcgMC0zLjkgMi43NS00LjggNC4xNC0uNDQgNC41LTEuMTQgMTIuOTQtMiAxNy40M2gtNi4wM2MwLTEuNiAxLjM1LTIuNTYgMi45NS0yLjc1IDIuMy0uNi0xLjE1LTguNzktMS4yLTExLjM4LS4wNSAyLjk5LTIuOSAxMC45NC00LjUgMTQuMTNoLTQuNjRjMC0xLjcuNzUtMi42IDIuMzUtMi45NSAzLS43IDIuNS03Ljk5IDItMTEuNTgtLjU1LTMuNy0xLjQtMTEuMTMtNC40LTE0Ljk4LTIuNi0zLjI5LTMuNjktNi43OC00Ljk5LTEwLjM4LS44LTIuNS0yLjE0LTkuOTgtMi4xNC0xNC41N3MuNjUtOS40OCAxLjU1LTEyLjM4Ii8+PC9zdmc+Cg==";

export type LlamaindexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** LlamaIndex, brand colour #000000. */
export function LlamaindexLogo({ size = 48, alt = "LlamaIndex", style, ...props }: LlamaindexLogoProps) {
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

export default LlamaindexLogo;
