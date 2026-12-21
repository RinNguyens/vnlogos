// Adobe Dreamweaver logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA1NCA1NCI+PHRpdGxlPkFkb2JlIERyZWFtd2VhdmVyPC90aXRsZT48cGF0aCBmaWxsPSIjNDcwMTM3IiBkPSJNNDQuMjcgMEg5Ljc0QTkuNzQgOS43NCAwIDAgMCAwIDkuNzR2MzQuNTJBOS43NCA5Ljc0IDAgMCAwIDkuNzQgNTRoMzQuNTNBOS43NCA5Ljc0IDAgMCAwIDU0IDQ0LjI2VjkuNzRBOS43NCA5Ljc0IDAgMCAwIDQ0LjI3IDAiLz48cGF0aCBmaWxsPSIjZmY2MWY2IiBkPSJNMTMuOTEgMTQuNjJjNi4zNiAwIDExLjU0IDMuNjYgMTEuNTQgMTIuMDYgMCA4LjEtNS4zMyAxMi43My0xMS41NyAxMi43M0g1LjM0VjE0LjZ6bS0yLjAzIDE4LjgzaDIuNDhjMi41OSAwIDQuMTQtMi42MyA0LjE0LTYuNTEgMC00LjYzLTEuNTUtNi41NS00LjI1LTYuNTVoLTIuMzd6TTMzLjA0IDIwLjFjLjU1IDMuNyAxLjAzIDcuNTQgMS41NSAxMS4zMi41NS0zLjYzIDEuMTgtNy4zIDEuNy0xMC44OGw1LjAzLjA0Yy41OSAzLjYyIDEuMjIgNy4yOCAxLjggMTAuOTguNDItMy44NC45Ny03LjY1IDEuNDUtMTEuNDdoNS42NmwtMy43NCAxOS4yOC01Ljg3LjA0LTEuODUtOS41MS0xLjg1IDkuNWgtNi4xNGwtMy45Mi0xOS4zeiIvPjwvc3ZnPgo=";

export type AdobeDreamweaverLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Dreamweaver, brand colour #FF61F6. */
export function AdobeDreamweaverLogo({ size = 48, alt = "Adobe Dreamweaver", style, ...props }: AdobeDreamweaverLogoProps) {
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

export default AdobeDreamweaverLogo;
