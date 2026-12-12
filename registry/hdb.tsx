// HDBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NjQuMyIgaGVpZ2h0PSIxMjQuMSIgdmlld0JveD0iLTIgLTIuNiA0NjQuMyAxMjQuMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJoZGItZzEiIHgxPSIzNzYiIHgyPSI0MDYiIHkxPSIwIiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZiYjkxMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZGMwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJoZGItZzIiIHgxPSIzNjYiIHgyPSIzOTAiIHkxPSIxNCIgeTI9IjMxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMzUiIHN0b3AtY29sb3I9IiNmZmRjMDAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmYmI5MTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjYmUxMTI4IiBkPSJNNDIuNjggMTE5LjVWODcuOEgxNC43N3YzMS43SDB2LTcxaDE0Ljc3djI3LjA3aDI3LjkxVjQ4LjVINTcuNXY3MXptNTEuODQgMEg2NS41di03MWgyOS4wMnE2LjI2LjA5IDEwLjQzIDEuNTQgNy4wNyAyLjQ2IDExLjQ3IDkuMDEgMy41MiA1LjI5IDQuOCAxMS40NnQxLjI4IDExLjc2cTAgMTQuMTYtNS40IDIzLjk4LTcuMzEgMTMuMjUtMjIuNTggMTMuMjVtMTAuNDctNTIuODlxLTMuMjQtNS43OC0xMi44NS01Ljc4SDc5LjE3djQ2LjM0aDEyLjk3cTkuOTcgMCAxMy45LTEwLjM2IDIuMTUtNS42OCAyLjE1LTEzLjU0IDAtMTAuODQtMy4yLTE2LjY2Ii8+PHBhdGggZmlsbD0iIzQ2NDY0NiIgZD0iTTE2MS44MSAxMTkuNUgxMzAuNXYtNzFoMzMuNTZxMTIuNy4xOSAxOCA3LjU2IDMuMTggNC41MiAzLjE4IDEwLjg0IDAgNi41LTMuMTggMTAuNDYtMS43OCAyLjIxLTUuMjUgNC4wNCA1LjMgMS45NyA3Ljk5IDYuMjYgMi43IDQuMjkgMi43IDEwLjQgMCA2LjMyLTMuMSAxMS4zMy0xLjk3IDMuMzItNC45MiA1LjU4LTMuMzMgMi42MS03Ljg1IDMuNTYtNC41Mi45Ny05LjgyLjk3bS0uMzItMzEuMjZoLTE3LjIxdjE4LjkzaDE2Ljk3cTQuNTUgMCA3LjA4LTEuMjUgNC41OS0yLjMxIDQuNTktOC44NiAwLTUuNTUtNC40Ni03LjYyLTIuNDgtMS4xNS02Ljk3LTEuMm03LjE3LTEzLjU0cTIuODEtMS43MyAyLjgxLTYuMjEgMC00Ljk3LTMuNzUtNi41NS0zLjI0LTEuMTEtOC4yNS0xLjExaC0xNS4xOXYxNS42NmgxNi45N3E0LjU1IDAgNy40MS0xLjc5bTMzLjI1LTUuMDZxNS4zMS03LjE0IDE4LjI0LTcuMTQgOC40MSAwIDE0Ljk1IDMuNTEgNi41NCAzLjUyIDYuNTQgMTMuMjl2MjQuNzhxMCAyLjU4LjA5IDYuMjUuMTQgMi43Ny44IDMuNzcuNjYuOTggMS45NyAxLjYzdjIuMDhoLTE0LjU3cS0uNjEtMS42My0uODUtMy4wNy0uMjQtMS40My0uMzctMy4yNy0yLjc3IDMuMTgtNi4zOSA1LjQtNC4zMyAyLjYzLTkuNzkgMi42My02Ljk2IDAtMTEuNDktNC4xOS00LjU0LTQuMTgtNC41NC0xMS44NyAwLTkuOTYgNy4yOS0xNC40MiA0LTIuNDMgMTEuNzYtMy40OGw0LjU1LS41OXEzLjcyLS40OSA1LjMyLTEuMjMgMi44Ni0xLjI5IDIuODYtNC4wMiAwLTMuMzItMi4xOC00LjU5LTIuMTktMS4yNi02LjQyLTEuMjYtNC43NSAwLTYuNzIgMi40OC0xLjQxIDEuODMtMS44OCA0Ljk1aC0xMi45M3EuNDItNy4wOSAzLjc2LTExLjY0bTkuOTcgMzcuOTZxMS44NyAxLjY0IDQuNiAxLjY0IDQuMzIgMCA3Ljk3LTIuNjcgMy42NC0yLjY4IDMuNzktOS43N3YtNS4yNnEtMS4yNy44NS0yLjU2IDEuMzYtMS4yOS41My0zLjU2Ljk4bC0zIC41OXEtNC4yNC43OS02LjA3IDEuOTQtMy4xIDEuOTItMy4xIDUuOTggMCAzLjYzIDEuOTMgNS4yMW02NS40OS0zM3EtNy4wNiAwLTkuNjggNi4yOS0xLjM2IDMuMzItMS4zNiA4LjQ3djMwLjE0SDI1Mi41VjYzLjkzaDEzLjM5djguMTJxMi42OC00LjI5IDUuMDYtNi4xOCA0LjI4LTMuMzcgMTAuODYtMy4zNyA4LjIyIDAgMTMuNDYgNC41MiA1LjIzIDQuNTIgNS4yMyAxNC45OXYzNy40OWgtMTQuMjJWODUuNjRxMC00LjM5LTEuMTEtNi43NS0yLjA2LTQuMjktNy44LTQuMjltNzguMTMgNDQuOWgtMTYuMTFsLTEyLjI0LTIyLjUyLTUuNTMgNS45NHYxNi41OEgzMDguNXYtNzFoMTMuMTJ2MzguMzhsMTYuNjMtMTkuODJoMTYuNTVsLTE3Ljg1IDIwLjE1eiIvPjxwYXRoIGZpbGw9InVybCgjaGRiLWcyKSIgZD0iTTM3OC42LS42Yy4yIDEuNzcuODMgNy42NyAxLjIgMTAuNnMuNTMgNC44MyAxIDcgMS4wMiA0LjI1IDEuOCA2IDEuODMgMy4yNyAyLjkgNC41IDIuMzIgMi4xNSAzLjUgMi45IDMgMS4zMyAzLjYgMS42Yy0yLjEuMTUtOC4xNy43My0xMi42LjlzLTEwLjczLjIyLTE0IC4xLTQuMjMtLjA1LTUuNi0uOC0yLjItMi0yLjYtMy43LS4yNS00LjMzLjItNi41IDEuMTctNC4yNSAyLjUtNi41IDMuNTgtNC45MiA1LjUtNyAzLjktMy45OCA2LTUuNSA1LjUtMyA2LjYtMy42Ii8+PHBhdGggZmlsbD0idXJsKCNoZGItZzEpIiBkPSJNMzc1LjMgNDAuOGMxLjQ1LS4yOCAzLjQyLS44NyA4LjctMS43czE2LjgzLTIuMjggMjMtMy4zIDkuNS0xLjggMTQtMi44IDkuMTctMi4xOCAxMy0zLjIgNi44My0xLjkgMTAtMi45IDYuMjgtMi4wOCA5LTMuMSA2LjA4LTIuNSA3LjMtM2MtLjI4IDEuMDMtLjkyIDQuMTctMS43IDYuMnMtMiA0LTMgNi0xLjgzIDQtMyA2LTIuNjcgNC00IDYtMi42NyA0LTQgNi0yLjUgNC00IDYtMy4zMyA0LTUgNi0zLjE3IDQtNSA2LTMuOTggNC4yMy02IDYtMy44MyAzLjItNi4xIDQuNi00Ljc1IDIuOC03LjUgMy44LTYuNSAyLjE1LTkgMi4yLTQuMTctLjYzLTYtMS45LTMuMzMtMy43NS01LTUuNy0zLjYzLTMuOTItNS02LTIuMi00LjE3LTMuMi02LjUtMS45LTQuOTItMi44LTcuNS0xLjg3LTUuNjctMi42LTgtMS40NS00LjQ3LTEuOC02LS4yNS0yLjY3LS4zLTMuMiIvPjwvc3ZnPgo=";
const mask = color;

export type HdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** HDBank wordmark, brand colour #BE1128. The colour logo is made for light backgrounds. */
export function HdbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "HDBank", style, ...props }: HdbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.741), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default HdbLogo;
