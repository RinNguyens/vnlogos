// ether.fi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUyIDUwIDkwMCA5MDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZXRoZXItZmktYSIgeDE9IjgwIiB4Mj0iOTMwIiB5MT0iNTYwIiB5Mj0iNDQwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmJiZGZiIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iIzZiNjdlOCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2I0NWFmOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNldGhlci1maS1hKSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyMiIgZD0iTTQ0MyA3MiA3NCA0NDAgMTEwIDU3MiAyNDAgNjA2IDYwNiAyMzYgNTcyIDEwM1pMNDgwIDIwMCA2MDYgMjM2TTQ4MCAyMDAgMjAwIDQ3OCAyNDAgNjA2IDI3MCA3MzYgMzk3IDc2NSA0MzcgODkzIDU2MCA5MzIgOTMwIDU2MCA5MDAgNDMwIDc2OCAzOTcgMzk3IDc2NSAzNjggNjQwIDI0MCA2MDZNNzQgNDQwIDIwMCA0NzggMTEwIDU3Mk0yODggMjM4IDQxMCAyNjIgNDQzIDM5MyAzMjIgMzU3Wk00MTAgMjYyIDMyMiAzNTdNMzY4IDY0MCA0MTIgNTkyIDM4MCA0NjYgNTA4IDQ5NSA1MzcgNjI1IDQxMiA1OTIgNTA4IDQ5NU0zOTcgNzY1IDUyNSA4MDAgNDM3IDg5M001MjUgODAwIDU2MCA5MzJNNTI1IDgwMCA4MDYgNTIyIDkzMCA1NjBNNzY4IDM5NyA4MDYgNTIyTTYxMCA1NTIgNzM1IDU5MCA3NjYgNzE2IDY0NSA2ODJaTTczNSA1OTAgNjQ1IDY4MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUyIDUwIDkwMCA5MDAiPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIyIiBkPSJNNDQzIDcyIDc0IDQ0MCAxMTAgNTcyIDI0MCA2MDYgNjA2IDIzNiA1NzIgMTAzWkw0ODAgMjAwIDYwNiAyMzZNNDgwIDIwMCAyMDAgNDc4IDI0MCA2MDYgMjcwIDczNiAzOTcgNzY1IDQzNyA4OTMgNTYwIDkzMiA5MzAgNTYwIDkwMCA0MzAgNzY4IDM5NyAzOTcgNzY1IDM2OCA2NDAgMjQwIDYwNk03NCA0NDAgMjAwIDQ3OCAxMTAgNTcyTTI4OCAyMzggNDEwIDI2MiA0NDMgMzkzIDMyMiAzNTdaTTQxMCAyNjIgMzIyIDM1N00zNjggNjQwIDQxMiA1OTIgMzgwIDQ2NiA1MDggNDk1IDUzNyA2MjUgNDEyIDU5MiA1MDggNDk1TTM5NyA3NjUgNTI1IDgwMCA0MzcgODkzTTUyNSA4MDAgNTYwIDkzMk01MjUgODAwIDgwNiA1MjIgOTMwIDU2ME03NjggMzk3IDgwNiA1MjJNNjEwIDU1MiA3MzUgNTkwIDc2NiA3MTYgNjQ1IDY4MlpNNzM1IDU5MCA2NDUgNjgyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type EtherFiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ether.fi, brand colour #8462EE. */
export function EtherFiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ether.fi", style, ...props }: EtherFiLogoProps) {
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

export default EtherFiLogo;
