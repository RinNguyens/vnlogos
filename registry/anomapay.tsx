// AnomaPay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0Ny44OCI+PHBhdGggZmlsbD0iIzk5OSIgZD0ibTguNSA0Mi41LTMuMDgtMy4wOGExLjQzIDEuNDMgMCAwIDEgMC0yLjAzbDExLjkzLTExLjkzYTkuNDMgOS40MyAwIDAgMSAxMy4zMiAwTDQyLjMgMzcuMWMuNy43LjcgMS44NSAwIDIuNTVsLTIuNTUgMi41NWMtLjcuNy0xLjg1LjctMi41NSAwTDI1LjU2IDMwLjU2YTIuMiAyLjIgMCAwIDAtMy4xIDBMMTAuNTEgNDIuNWMtLjU2LjU2LTEuNDcuNTYtMi4wMiAwIi8+PHBhdGggZD0iTTE5Ljg0IDM3LjA5djkuODZjMCAuNTIuNjMuOTMgMS40LjkzaDUuNWMuNzcgMCAxLjQtLjQxIDEuNC0uOTNWMzcuMWMwLS41MS0uNjMtLjkzLTEuNC0uOTNoLTUuNWMtLjc3IDAtMS40LjQyLTEuNC45MyIvPjxwYXRoIGZpbGw9IiNmNTFjMmIiIGQ9Im0zMi42OCAyMC41MyA5Ljc4LTkuN2MuNjEtLjYyLjYxLTEuNiAwLTIuMjNsLTIuODctMi44OWExLjU3IDEuNTcgMCAwIDAtMi4yMiAwbC05Ljc0IDkuNjkuMDQtMTMuODJDMjcuNjcuNyAyNi45NyAwIDI2LjEgMGgtNC4wOGExLjU1IDEuNTUgMCAwIDAtMS41NyAxLjU1bC0uMDUgMTMuOS05Ljc5LTkuNzVjLS42MS0uNjEtMS42LS42LTIuMjIgMEw1LjUyIDguNmMtLjYxLjYtLjYgMS42IDAgMi4yMWw5LjcyIDkuNjUtMTMuNjctLjA0Yy0uODYgMC0xLjU2LjctMS41NyAxLjU2djQuMDhjLS4wMi44Ny42OCAxLjU3IDEuNTUgMS41OGw1LjUuMDJjMi40IDAgNC42My0xLjE3IDUuOTktMy4xNWExMy4xNCAxMy4xNCAwIDAgMSAyMS43Ni4wMyA3LjQgNy40IDAgMCAwIDYuMDcgMy4yM2w1LjU2LjAyYy44NiAwIDEuNTYtLjcgMS41Ny0xLjU2di00LjA5YTEuNTUgMS41NSAwIDAgMC0xLjU0LTEuNTdsLTEzLjc2LS4wNXoiLz48L3N2Zz4K";

export type AnomapayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AnomaPay, brand colour #F51C2B. */
export function AnomapayLogo({ size = 48, alt = "AnomaPay", style, ...props }: AnomapayLogoProps) {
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

export default AnomapayLogo;
