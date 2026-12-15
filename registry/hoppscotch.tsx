// Hoppscotch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwOTA5MGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjYzIDQuNzVhOC45IDguOSAwIDAgMSA1LjMgNy45M2MxLjg2IDEuNDcgMy43MiAzLjUzIDIuODUgNS40Ny0uOTcgMi4xNy00LjQxIDIuMDgtOC4zMy45OGE3LjEgNy4xIDAgMCAxLTEwLjM5LTQuNjJDMS42MiAxMi4zMy0uNzUgOS44My4yMiA3LjY2Yy44Ni0xLjk0IDMuNjMtMS45NCA1Ljk3LTEuNTNhOC45IDguOSAwIDAgMSA5LjQ0LTEuMzhNMS44NiA4LjM5Yy0uNDcgMS4wNiAyLjA2IDQuMDUgOC45NyA3LjEzczEwLjg0IDIuOTUgMTEuMyAxLjljLjQtLjg4LTEuMi0yLjU2LTMuMDQtMy44NmEzNCAzNCAwIDAgMC01LjkzLTMuMjhjLS43LS4zLS45Ni0xLjEzLS42Ny0xLjc5LjMtLjY1LjkzLTEuMDkgMi4yOC0xLjE1LjY0IDAgLjcyLS4xOC43NS0uMzMuMDMtLjIzLS4yOS0uNDctLjYyLS42MmE3LjEgNy4xIDAgMCAwLTguMTQgMS42OGMtMi4xOS0uNDktNC41LS41NS00LjkuMzJtMTEuMDkgNS42N2MtLjI0LjU0LS45OC43My0xLjY2LjQzcy0xLjAyLS45OC0uNzgtMS41Mi45OC0uNzMgMS42NS0uNDMgMS4wMy45OC43OCAxLjUybTQuMDIgMi4zMmMuNy4yIDEuNC0uMDkgMS41Ni0uNjYuMTYtLjU2LS4yOC0xLjE4LS45OC0xLjM4cy0xLjQuMS0xLjU2LjY2LjI3IDEuMTguOTggMS4zOE03LjIyIDkuNzRjLjYyLjM4Ljg3IDEuMS41NiAxLjZzLTEuMDcuNTktMS42OS4yLS44Ny0xLjEtLjU2LTEuNiAxLjA3LS42IDEuNjktLjIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjYzIDQuNzVhOC45IDguOSAwIDAgMSA1LjMgNy45M2MxLjg2IDEuNDcgMy43MiAzLjUzIDIuODUgNS40Ny0uOTcgMi4xNy00LjQxIDIuMDgtOC4zMy45OGE3LjEgNy4xIDAgMCAxLTEwLjM5LTQuNjJDMS42MiAxMi4zMy0uNzUgOS44My4yMiA3LjY2Yy44Ni0xLjk0IDMuNjMtMS45NCA1Ljk3LTEuNTNhOC45IDguOSAwIDAgMSA5LjQ0LTEuMzhNMS44NiA4LjM5Yy0uNDcgMS4wNiAyLjA2IDQuMDUgOC45NyA3LjEzczEwLjg0IDIuOTUgMTEuMyAxLjljLjQtLjg4LTEuMi0yLjU2LTMuMDQtMy44NmEzNCAzNCAwIDAgMC01LjkzLTMuMjhjLS43LS4zLS45Ni0xLjEzLS42Ny0xLjc5LjMtLjY1LjkzLTEuMDkgMi4yOC0xLjE1LjY0IDAgLjcyLS4xOC43NS0uMzMuMDMtLjIzLS4yOS0uNDctLjYyLS42MmE3LjEgNy4xIDAgMCAwLTguMTQgMS42OGMtMi4xOS0uNDktNC41LS41NS00LjkuMzJtMTEuMDkgNS42N2MtLjI0LjU0LS45OC43My0xLjY2LjQzcy0xLjAyLS45OC0uNzgtMS41Mi45OC0uNzMgMS42NS0uNDMgMS4wMy45OC43OCAxLjUybTQuMDIgMi4zMmMuNy4yIDEuNC0uMDkgMS41Ni0uNjYuMTYtLjU2LS4yOC0xLjE4LS45OC0xLjM4cy0xLjQuMS0xLjU2LjY2LjI3IDEuMTguOTggMS4zOE03LjIyIDkuNzRjLjYyLjM4Ljg3IDEuMS41NiAxLjZzLTEuMDcuNTktMS42OS4yLS44Ny0xLjEtLjU2LTEuNiAxLjA3LS42IDEuNjktLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNjMgNC43NWE4LjkgOC45IDAgMCAxIDUuMyA3LjkzYzEuODYgMS40NyAzLjcyIDMuNTMgMi44NSA1LjQ3LS45NyAyLjE3LTQuNDEgMi4wOC04LjMzLjk4YTcuMSA3LjEgMCAwIDEtMTAuMzktNC42MkMxLjYyIDEyLjMzLS43NSA5LjgzLjIyIDcuNjZjLjg2LTEuOTQgMy42My0xLjk0IDUuOTctMS41M2E4LjkgOC45IDAgMCAxIDkuNDQtMS4zOE0xLjg2IDguMzljLS40NyAxLjA2IDIuMDYgNC4wNSA4Ljk3IDcuMTNzMTAuODQgMi45NSAxMS4zIDEuOWMuNC0uODgtMS4yLTIuNTYtMy4wNC0zLjg2YTM0IDM0IDAgMCAwLTUuOTMtMy4yOGMtLjctLjMtLjk2LTEuMTMtLjY3LTEuNzkuMy0uNjUuOTMtMS4wOSAyLjI4LTEuMTUuNjQgMCAuNzItLjE4Ljc1LS4zMy4wMy0uMjMtLjI5LS40Ny0uNjItLjYyYTcuMSA3LjEgMCAwIDAtOC4xNCAxLjY4Yy0yLjE5LS40OS00LjUtLjU1LTQuOS4zMm0xMS4wOSA1LjY3Yy0uMjQuNTQtLjk4LjczLTEuNjYuNDNzLTEuMDItLjk4LS43OC0xLjUyLjk4LS43MyAxLjY1LS40MyAxLjAzLjk4Ljc4IDEuNTJtNC4wMiAyLjMyYy43LjIgMS40LS4wOSAxLjU2LS42Ni4xNi0uNTYtLjI4LTEuMTgtLjk4LTEuMzhzLTEuNC4xLTEuNTYuNjYuMjcgMS4xOC45OCAxLjM4TTcuMjIgOS43NGMuNjIuMzguODcgMS4xLjU2IDEuNnMtMS4wNy41OS0xLjY5LjItLjg3LTEuMS0uNTYtMS42IDEuMDctLjYgMS42OS0uMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HoppscotchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hoppscotch, brand colour #09090B. */
export function HoppscotchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hoppscotch", style, ...props }: HoppscotchLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HoppscotchLogo;
