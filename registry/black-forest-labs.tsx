// Black Forest Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii01LjI3IC01LjI3IDI3MC41NCAyNzAuNTQiPjx0aXRsZT5CbGFjayBGb3Jlc3QgTGFiczwvdGl0bGU+PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNjAiIGhlaWdodD0iMjYwIiBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMjYwIDI2MCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNjB2MjYwSDB6Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI2JsYWNrLWZvcmVzdC1sYWJzLWNsaXAwXzE0MzRfMTA5KSI+PHBhdGggZmlsbD0iIzA3MTMwZSIgZD0iTTE3Mi4wNSAxMTkuOTd2MjkuNDJsLTIzLjI2IDMyLjg1djE3LjA4SDMybDk4LjI3LTEzOC4zNHptNTYuMzYgNzkuMzVoLTMyLjk4VjE4Mi4zbC0yMy4zOC0zMi45di0yOS40M3pNNjUuMSAxODIuMjRoMjAuOTNsNDQuMjMtNjIuMjdoMjAuODlsLTQ0LjIzIDYyLjI3aDIwLjk5bDQ0LjEyLTYyLjI3aC0yMC44OGwtMjAuODktMjkuNDN6Ii8+PC9nPjwvc3ZnPjwvc3ZnPgo=";

export type BlackForestLabsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Black Forest Labs, brand colour #07130E. */
export function BlackForestLabsLogo({ size = 48, alt = "Black Forest Labs", style, ...props }: BlackForestLabsLogoProps) {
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

export default BlackForestLabsLogo;
