// Behance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNzY5ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2Ljk3IDE2LjkzYTIuNiAyLjYgMCAwIDAgMS45LjY3IDIuNSAyLjUgMCAwIDAgMS41My0uNDdxLjU2LS4zNy43OC0xaDIuNTlhNSA1IDAgMCAxLTEuOSAyLjkgNS4zIDUuMyAwIDAgMS0zLjEuODggNiA2IDAgMCAxLTIuMjgtLjQzIDUgNSAwIDAgMS0xLjcyLTEuMiA2IDYgMCAwIDEtMS4wOC0xLjg4IDcgNyAwIDAgMS0uMzktMi40cTAtMS4yMS40LTIuMzRhNS4zIDUuMyAwIDAgMSA1LjA5LTMuNiA1IDUgMCAwIDEgMi4zNy41NXExLjAyLjU2IDEuNjcgMS40OWE2IDYgMCAwIDEgLjk1IDIuMTNxLjI5IDEuMjQuMiAyLjUxaC03LjdjLS4wNi43OS4xOSAxLjU3LjY5IDIuMTlNNi45NSA0LjA4YTggOCAwIDAgMSAxLjkyLjIgNCA0IDAgMCAxIDEuNS42NHEuNjMuNDYuOTUgMS4xOC4zNi44OC4zNCAxLjgzYTMuNSAzLjUgMCAwIDEtLjUgMS45NiAzLjcgMy43IDAgMCAxLTEuNSAxLjI5IDMuNiAzLjYgMCAwIDEgMi4wMiAxLjQ0Yy40Ny43NC43IDEuNjEuNjcgMi41YTUgNSAwIDAgMS0uNDIgMi4wMiA0IDQgMCAwIDEtMS4xNiAxLjQyIDUgNSAwIDAgMS0xLjY5LjggNyA3IDAgMCAxLTEuOTMuMjZIMFY0LjA4em0tLjI0IDEyLjlxLjQ3LjAxLjkyLS4xYTIgMiAwIDAgMCAuNzYtLjMzcS4zNS0uMjMuNTQtLjYyLjItLjQ4LjE5LTFhMiAyIDAgMCAwLS42NC0xLjcyIDIuNiAyLjYgMCAwIDAtMS43LS41SDMuMjR2NC4yN3ptMTMuNjQtNS45NmEyLjEgMi4xIDAgMCAwLTEuNjYtLjYyIDIuMyAyLjMgMCAwIDAtMS4xNi4yNiAzIDMgMCAwIDAtLjc0LjYyIDIgMiAwIDAgMC0uNC43OXEtLjEuMzYtLjEzLjczaDQuNzdhMy4yIDMuMiAwIDAgMC0uNjgtMS43OG0tMTMuODItLjY1YTIuMyAyLjMgMCAwIDAgMS40My0uNDNjLjQtLjM2LjYtLjg4LjU2LTEuNDJhMiAyIDAgMCAwLS4xOC0uODkgMS4zIDEuMyAwIDAgMC0uNS0uNTMgMiAyIDAgMCAwLS43LS4yNyA0IDQgMCAwIDAtLjg0LS4wOEgzLjI0djMuNjN6bTE1LjA5LTUuMjVoLTUuOTh2MS41M2g1Ljk4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuOTcgMTYuOTNhMi42IDIuNiAwIDAgMCAxLjkuNjcgMi41IDIuNSAwIDAgMCAxLjUzLS40N3EuNTYtLjM3Ljc4LTFoMi41OWE1IDUgMCAwIDEtMS45IDIuOSA1LjMgNS4zIDAgMCAxLTMuMS44OCA2IDYgMCAwIDEtMi4yOC0uNDMgNSA1IDAgMCAxLTEuNzItMS4yIDYgNiAwIDAgMS0xLjA4LTEuODggNyA3IDAgMCAxLS4zOS0yLjRxMC0xLjIxLjQtMi4zNGE1LjMgNS4zIDAgMCAxIDUuMDktMy42IDUgNSAwIDAgMSAyLjM3LjU1cTEuMDIuNTYgMS42NyAxLjQ5YTYgNiAwIDAgMSAuOTUgMi4xM3EuMjkgMS4yNC4yIDIuNTFoLTcuN2MtLjA2Ljc5LjE5IDEuNTcuNjkgMi4xOU02Ljk1IDQuMDhhOCA4IDAgMCAxIDEuOTIuMiA0IDQgMCAwIDEgMS41LjY0cS42My40Ni45NSAxLjE4LjM2Ljg4LjM0IDEuODNhMy41IDMuNSAwIDAgMS0uNSAxLjk2IDMuNyAzLjcgMCAwIDEtMS41IDEuMjkgMy42IDMuNiAwIDAgMSAyLjAyIDEuNDRjLjQ3Ljc0LjcgMS42MS42NyAyLjVhNSA1IDAgMCAxLS40MiAyLjAyIDQgNCAwIDAgMS0xLjE2IDEuNDIgNSA1IDAgMCAxLTEuNjkuOCA3IDcgMCAwIDEtMS45My4yNkgwVjQuMDh6bS0uMjQgMTIuOXEuNDcuMDEuOTItLjFhMiAyIDAgMCAwIC43Ni0uMzNxLjM1LS4yMy41NC0uNjIuMi0uNDguMTktMWEyIDIgMCAwIDAtLjY0LTEuNzIgMi42IDIuNiAwIDAgMC0xLjctLjVIMy4yNHY0LjI3em0xMy42NC01Ljk2YTIuMSAyLjEgMCAwIDAtMS42Ni0uNjIgMi4zIDIuMyAwIDAgMC0xLjE2LjI2IDMgMyAwIDAgMC0uNzQuNjIgMiAyIDAgMCAwLS40Ljc5cS0uMS4zNi0uMTMuNzNoNC43N2EzLjIgMy4yIDAgMCAwLS42OC0xLjc4bS0xMy44Mi0uNjVhMi4zIDIuMyAwIDAgMCAxLjQzLS40M2MuNC0uMzYuNi0uODguNTYtMS40MmEyIDIgMCAwIDAtLjE4LS44OSAxLjMgMS4zIDAgMCAwLS41LS41MyAyIDIgMCAwIDAtLjctLjI3IDQgNCAwIDAgMC0uODQtLjA4SDMuMjR2My42M3ptMTUuMDktNS4yNWgtNS45OHYxLjUzaDUuOTh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BehanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Behance, brand colour #1769FF. */
export function BehanceLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Behance", style, ...props }: BehanceLogoProps) {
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

export default BehanceLogo;
