// TPBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OTkuMjYiIGhlaWdodD0iMTE1LjA2IiB2aWV3Qm94PSItMC45OCAtMS41NSA0OTkuMjYgMTE1LjA2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRwYi1nMSIgeDE9IjExLjAyIiB4Mj0iMTA4LjI3IiB5MT0iLjk2IiB5Mj0iMjAuNDQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmYmI0MTMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNkZTVkMjciLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idHBiLWcyIiB4MT0iMTIzLjU4IiB4Mj0iNTMuNTciIHkxPSI1MS41MSIgeTI9Ijg0LjEzIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmJiNDEzIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGU1ZDI3Ii8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InRwYi1nMyIgeDE9IjguNzEiIHgyPSIyNy42OSIgeTE9IjkxLjk0IiB5Mj0iOS41MSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZiYjQxMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2RlNWQyNyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjdHBiLWcxKSIgZD0iTTExNi43Ny45NWMtLjE1LjAxLS4yMy4wMS0uMjMuMDFIMTEuMDJsOTcuMTIgNDEuNzcgMTUuOS0yNy41NGMxLjcxLTMuNiAxLjc2LTcuMDguNzctOC45OC0yLjY0LTUuMS02Ljk5LTUuMjktOC4wNC01LjI2Ii8+PHBhdGggZmlsbD0idXJsKCN0cGItZzIpIiBkPSJNMTI0LjMxIDE0LjU0IDM5LjggNzguNTVsMTYuNjMgMjguNjRzMS45MSAzLjgyIDcuMiAzLjgyIDcuNjUtNC40MSA3LjY1LTQuNDFsNTIuNzYtOTEuNDFjLjEtLjIyLjE4LS40My4yNy0uNjUiLz48cGF0aCBmaWxsPSJ1cmwoI3RwYi1nMykiIGQ9Ik00NC41NCAxNS4zOCAxMS4wMi45NnMtNi45MSAwLTguOTcgNS44NWMtMS43OSA1LjA5IDEuNDcgOS4yNiAxLjQ3IDkuMjZsNTIuODkgOTEuMDh6Ii8+PHBhdGggZmlsbD0iIzU3MzM4MCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjMzLjExIDE0Ljk3Yy0xMi41NC4xNi0yNC41NiA0Ljc0LTI0LjU2IDQuNzR2NzcuM0gyMjRWNjYuNzhjMy44OCAxLjI4IDEwIDEuODQgMTkuNTEtLjM3IDIxLjMtNC45MyAxOS45Ni0yNS4xMSAxOS45Ni0yNS4xMXMxLjQ1LTE0LjY4LTE0LjAxLTIyLjk4Yy00Ljg0LTIuNTktMTAuNjUtMy40Mi0xNi4zNS0zLjM1bTY3LjM4LjI2Yy04LjAyLjA2LTE2LjIgMS43Ni0yMi4wOSAzLjcxdjczLjg4Yy4wMy4wMSAyMS4wOCA5LjEyIDM5LjExIDEuNTIgMTguMDMtNy42MSAxMi42LTI1LjQyIDEyLjYtMjUuNDJzLTIuOTMtMTAuNzYtMTUuMzItMTQuNDVjMCAwIDE3LjI3LTUuNDQgMTIuMTctMjQuNjYtMy4zOC0xMS4yNi0xNC43Ni0xNC42Ny0yNi40OC0xNC41OHptMTQ2Ljg0LjAydjgxLjY5aDkuMDJWNjYuMTZsMjguMDIgMzAuNzhoMTEuM2wtMjktMzAuOTYgMjkuMTEtMzAuMzFoLTExLjNsLTI4LjEzIDI5LjA5VjE1LjI1em0tMzA2LjgzLjA1VjI5aDE4LjgzdjY4LjAyaDE1LjQ3VjI5aDE4LjcyVjE1LjN6bTE2MS44MSA3LjQxYzIuNTkuMDYgNS4xMy40NyA3LjI3IDEuNDUgOC41OCAzLjkxIDguNTggOS45OSA4LjU4IDkuOTlzMy4xNSAxNS42NS0xMy43OSAxNi44NGMtOS4xNC42NS0xNC4wNy41LTE2LjczLjIzdi0yNi4yYzIuNjMtLjgxIDguNzQtMi40NSAxNC42Ny0yLjMxbS02OC43NyA0LjY5YzE2LjQ4LjIzIDEzLjkgMTYuNTkgMTMuOSAxNi41OXMtMS4wMSAxMC4yLTEzLjc5IDEwLjk5Yy00LjQ3LjI3LTcuNTMgMC05LjY1LS40OFYyOC42NmMyLjU2LS44IDUuNjgtMS4zMSA5LjU0LTEuMjV6bTE4MS4wOSA3Ljg0cy0xMS41Mi0uNDQtMjEuODQgNC44OXY1Ni44MWg5LjM1VjQ2LjIxczkuODgtNS40MyAxOC43OS0yLjA2YzguOTEgMy4zNiA4LjI2IDExLjczIDguMzcgMTIuMjd2NDAuNTJoOS4yM1Y1My45MnMxLjMtMTguNDYtMjMuOS0xOC42OG0tNTEuNi4xMXMtMTMuMzYtLjMzLTIwLjEgNC41NmwyLjYxIDYuNDFzMTIuNzEtNi41MiAyMy40Ni0yLjVjMCAwIDcuMTcgMi4xNyA2Ljg1IDExLjQxdjMuMzZzLTI5Ljk2LTEuNDEtMzUuMiAxMy40OGMtNS40MyAxNS40MiA4LjI2IDIyLjQ4IDguMjYgMjIuNDhzMy41IDIuNDggMTUuNzUgMi41MmM1Ljg1LjAyIDEyLjc3LS45NCAxOS43Ny00LjE1VjU1LjM0czEuMTktMTkuOTktMjEuNC0xOS45OW0tNjYuNTUgMjMuMDZjOC4xNy0uMDUgMTguMjYgMS4xMyAyMS42OCA2LjgxIDUuNDUgOS4wNSAxLjUyIDE1LjU0IDEuNTIgMTUuNTRzLTQuNzggOS44OC0xOS45OCA4LjY5Yy01LjY1LS40NS05LjQ3LTEuMDItMTIuMDYtMS41OFY1OC45M2MyLjEyLS4yMyA1LjE4LS40OSA4Ljg0LS41Mm03OS4zNyA2Ljd2MjIuNnMtMTcuMjggNS45Ny0yNC43Ny0xLjg1Yy03LjUtNy44Mi45OC0xNS42NC45OC0xNS42NHM0Ljc4LTUuMjIgMjMuNzktNS4xMSIvPjwvc3ZnPgo=";
const mask = color;

export type TpbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** TPBank wordmark, brand colour #573380. The colour logo is made for light backgrounds. */
export function TpbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "TPBank", style, ...props }: TpbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 4.339), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default TpbLogo;
