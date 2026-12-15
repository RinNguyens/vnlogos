// ts-node logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMTc4YzYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk5OSAwYy0uMTk2IDAtLjM5Mi4wNS0uNTY4LjE1M0wyLjAyNiA1LjU4YTEuMTQgMS4xNCAwIDAgMC0uNTY4Ljk4M1YxNy40M2MwIC40MDYuMjE2Ljc4MS41NjguOTg0bDUuNzg3IDMuMzQ0di03LjM0NEg0Ljc0OHYtMS45NDNoOC4zNDJ2MS45NDNoLTMuMDY1djguNjIybDEuNDA2LjgxMmMuMzUxLjIwMy43ODQuMjAzIDEuMTM2IDBsMi4zMTctMS4zMzhhMy45NiAzLjk2IDAgMCAxLTEuMTk1LTEuNDEzbDEuODAxLTEuMDQyYy4zNjEuNTkuODA2IDEuMDYgMS40OCAxLjI1bDIuMTc0LTEuMjU2Yy0uMTI3LS41NjgtLjY5OC0uODIzLTEuNTg0LTEuMjFsLS41NTMtLjIzOGMtMS41OTYtLjY4LTIuNjU1LTEuNTMyLTIuNjU1LTMuMzM0IDAtMS42NTggMS4yNjUtMi45MjIgMy4yNC0yLjkyMiAxLjQwNiAwIDIuNDE3LjQ5IDMuMTQ0IDEuNzdsLTEuNzIzIDEuMTA1Yy0uMzc5LS42OC0uNzktLjk0OC0xLjQyMS0uOTQ4LS42NDggMC0xLjA2LjQxLTEuMDYuOTQ4IDAgLjY2My40MTIuOTMyIDEuMzYgMS4zNDNsLjU1My4yMzdjMS4zMzYuNTczIDIuMjU1IDEuMTU1IDIuNjc2IDIuMTA3bC44NTMtLjQ5M2MuMzUyLS4yMDMuNTY4LS41NzguNTY4LS45ODRWNi41NjVjMC0uNDA2LS4yMTYtLjc4Mi0uNTY4LS45ODRMMTIuNTY3LjE1M0ExLjEzIDEuMTMgMCAwIDAgMTEuOTk5IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMHEtLjMgMC0uNTcuMTVsLTkuNCA1LjQzYTEuMSAxLjEgMCAwIDAtLjU3Ljk4djEwLjg3YzAgLjQuMjEuNzguNTcuOThsNS43OCAzLjM1VjE0LjRINC43NXYtMS45NGg4LjM0djEuOTRoLTMuMDZ2OC42M2wxLjQuOGMuMzUuMjEuNzkuMjEgMS4xNCAwbDIuMzEtMS4zM2E0IDQgMCAwIDEtMS4yLTEuNDFsMS44MS0xLjA1Yy4zNi42LjggMS4wNiAxLjQ4IDEuMjVsMi4xNy0xLjI1Yy0uMTItLjU3LS43LS44Mi0xLjU4LTEuMjFsLS41NS0uMjRjLTEuNi0uNjgtMi42Ni0xLjUzLTIuNjYtMy4zMyAwLTEuNjYgMS4yNy0yLjkyIDMuMjQtMi45MiAxLjQgMCAyLjQyLjQ4IDMuMTUgMS43NkwxOSAxNS4yMmMtLjM4LS42OC0uNzktLjk1LTEuNDItLjk1LS42NSAwLTEuMDYuNDEtMS4wNi45NSAwIC42Ni40MS45MyAxLjM2IDEuMzRsLjU1LjI0YzEuMzQuNTcgMi4yNiAxLjE1IDIuNjggMi4xbC44NS0uNDljLjM2LS4yLjU3LS41Ny41Ny0uOThWNi41N2MwLS40MS0uMjEtLjc5LS41Ny0uOTlMMTIuNTcuMTVBMSAxIDAgMCAwIDEyIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type TsnodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ts-node, brand colour #3178C6. */
export function TsnodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ts-node", style, ...props }: TsnodeLogoProps) {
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

export default TsnodeLogo;
