// TPBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OTkuMjYiIGhlaWdodD0iMTE1LjA2IiB2aWV3Qm94PSItLjk4IC0xLjU1IDQ5OS4yNiAxMTUuMDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idHBiLWcxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjExLjAyIiB5MT0iLjk2IiB4Mj0iMTA4LjI3IiB5Mj0iMjAuNDQiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0ZCQjQxMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0RFNUQyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ0cGItZzIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4MT0iMTIzLjU4IiB5MT0iNTEuNTEiIHgyPSI1My41NyIgeTI9Ijg0LjEzIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGQkI0MTMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNERTVEMjciLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idHBiLWczIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjguNzEiIHkxPSI5MS45NCIgeDI9IjI3LjY5IiB5Mj0iOS41MSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkJCNDEzIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjREU1RDI3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN0cGItZzEpIiBkPSJNMTE2Ljc3Ljk1Yy0uMTUuMDEtLjIzLjAxLS4yMy4wMWgtMTA1LjUybDk3LjEyIDQxLjc3bDE1LjktMjcuNTRjMS43MS0zLjYgMS43Ni03LjA4Ljc3LTguOThjLTIuNjQtNS4xLTYuOTktNS4yOS04LjA0LTUuMjZ6Ii8+PHBhdGggZmlsbD0idXJsKCN0cGItZzIpIiBkPSJNMTI0LjMxIDE0LjU0bC04NC41MSA2NC4wMWwxNi42MyAyOC42NGMwIDAgMS45MSAzLjgyIDcuMiAzLjgyYzUuMjkgMCA3LjY1LTQuNDEgNy42NS00LjQxbDUyLjc2LTkxLjQxYy4xLS4yMi4xOC0uNDMuMjctLjY1eiIvPjxwYXRoIGZpbGw9InVybCgjdHBiLWczKSIgZD0iTTQ0LjU0IDE1LjM4bC0zMy41Mi0xNC40MmMwIDAtNi45MSAwLTguOTcgNS44NWMtMS43OSA1LjA5IDEuNDcgOS4yNiAxLjQ3IDkuMjZsNTIuODkgOTEuMDh6Ii8+PHBhdGggZmlsbD0iIzU3MzM4MCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjMzLjExIDE0Ljk3Yy0xMi41NC4xNi0yNC41NiA0Ljc0LTI0LjU2IDQuNzR2NzcuM2gxNS40NXYtMzAuMjNjMy44OCAxLjI4IDEwIDEuODQgMTkuNTEtLjM3YzIxLjMtNC45MyAxOS45Ni0yNS4xMSAxOS45Ni0yNS4xMWMwIDAgMS40NS0xNC42OC0xNC4wMS0yMi45OGMtNC44NC0yLjU5LTEwLjY1LTMuNDItMTYuMzUtMy4zNXptNjcuMzguMjZjLTguMDIuMDYtMTYuMiAxLjc2LTIyLjA5IDMuNzF2NzMuODd2LjAxaDBjLjAzLjAxIDIxLjA4IDkuMTIgMzkuMTEgMS41MmMxOC4wMy03LjYxIDEyLjYtMjUuNDIgMTIuNi0yNS40MmMwIDAtMi45My0xMC43Ni0xNS4zMi0xNC40NWMwIDAgMTcuMjctNS40NCAxMi4xNy0yNC42NmMtMy4zOC0xMS4yNi0xNC43Ni0xNC42Ny0yNi40OC0xNC41OHptMTQ2Ljg0LjAydjgxLjY5aDkuMDJ2LTMwLjc4bDI4LjAyIDMwLjc4aDExLjNsLTI5LTMwLjk2bDI5LjExLTMwLjMxaC0xMS4zbC0yOC4xMyAyOS4wOXYtNDkuNTF6bS0zMDYuODMuMDV2MTMuN2gxOC44M3Y2OC4wMmgxNS40N3YtNjguMDJoMTguNzJ2LTEzLjd6bTE2MS44MSA3LjQxYzIuNTkuMDYgNS4xMy40NyA3LjI3IDEuNDVjOC41OCAzLjkxIDguNTggOS45OSA4LjU4IDkuOTljMCAwIDMuMTUgMTUuNjUtMTMuNzkgMTYuODRjLTkuMTQuNjUtMTQuMDcuNS0xNi43My4yM3YtMjYuMmMyLjYzLS44MSA4Ljc0LTIuNDUgMTQuNjctMi4zMXptLTY4Ljc3IDQuNjljMTYuNDguMjMgMTMuOSAxNi41OSAxMy45IDE2LjU5YzAgMC0xLjAxIDEwLjItMTMuNzkgMTAuOTljLTQuNDcuMjctNy41MyAwLTkuNjUtLjQ4di0yNS44NGMyLjU2LS44IDUuNjgtMS4zMSA5LjU0LTEuMjV6bTE4MS4wOSA3Ljg0YzAgMC0xMS41Mi0uNDQtMjEuODQgNC44OXY1Ni44MWg5LjM1di01MC43M2MwIDAgOS44OC01LjQzIDE4Ljc5LTIuMDZjOC45MSAzLjM2IDguMjYgMTEuNzMgOC4zNyAxMi4yN3Y0MC41Mmg5LjIzdi00My4wMmMwIDAgMS4zLTE4LjQ2LTIzLjktMTguNjh6bS01MS42LjExYzAgMC0xMy4zNi0uMzMtMjAuMSA0LjU2bDIuNjEgNi40MWMwIDAgMTIuNzEtNi41MiAyMy40Ni0yLjVjMCAwIDcuMTcgMi4xNyA2Ljg1IDExLjQxdjMuMzZjMCAwLTI5Ljk2LTEuNDEtMzUuMiAxMy40OGMtNS40MyAxNS40MiA4LjI2IDIyLjQ4IDguMjYgMjIuNDhjMCAwIDMuNSAyLjQ4IDE1Ljc1IDIuNTJjNS44NS4wMiAxMi43Ny0uOTQgMTkuNzctNC4xNXYtMzcuNThjMCAwIDEuMTktMTkuOTktMjEuNC0xOS45OXptLTY2LjU1IDIzLjA2YzguMTctLjA1IDE4LjI2IDEuMTMgMjEuNjggNi44MWM1LjQ1IDkuMDUgMS41MiAxNS41NCAxLjUyIDE1LjU0YzAgMC00Ljc4IDkuODgtMTkuOTggOC42OWMtNS42NS0uNDUtOS40Ny0xLjAyLTEyLjA2LTEuNTh2LTI4Ljk0YzIuMTItLjIzIDUuMTgtLjQ5IDguODQtLjUyem03OS4zNyA2Ljd2MjIuNmMwIDAtMTcuMjggNS45Ny0yNC43Ny0xLjg1Yy03LjUtNy44Mi45OC0xNS42NC45OC0xNS42NGMwIDAgNC43OC01LjIyIDIzLjc5LTUuMTF6Ii8+PC9zdmc+Cg==";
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
