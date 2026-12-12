// HSBC Vietnam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjMuODkgMC4zNSAxMzcuNzEgMzcuMjkiPjxwYXRoIGQ9Ik05NC4zIDIwLjFoLTYuN3Y2LjZoLTMuNFYxMS4yaDMuNHY2LjNoNi43di02LjNoMy40djE1LjVoLTMuNHptMTEuNSA2LjljLTMuMyAwLTYuMS0xLjMtNi4yLTVoMy40YzAgMS43IDEgMi42IDIuOSAyLjYgMS40IDAgMi45LS43IDIuOS0yLjIgMC0xLjItMS4xLTEuNi0yLjgtMi4xbC0xLjEtLjNjLTIuNC0uNy00LjktMS43LTQuOS00LjQgMC0zLjUgMy4yLTQuNiA2LjItNC42czUuNiAxLjEgNS42IDQuNWgtMy40Yy0uMS0xLjQtLjktMi4yLTIuNS0yLjItMS4yIDAtMi41LjctMi41IDIgMCAxLjEgMSAxLjUgMy4yIDIuMmwxLjMuNGMyLjcuOCA0LjMgMS44IDQuMyA0LjMgMCAzLjUtMy40IDQuOC02LjQgNC44bTguMy0xNS44aDUuNGMxLjcgMCAyLjQgMCAzIC4yIDEuOS40IDMuMyAxLjcgMy4zIDMuN3MtMS4zIDMtMy4xIDMuNWMyLjEuNCAzLjYgMS41IDMuNiAzLjggMCAzLjUtMy41IDQuMy02LjIgNC4zSDExNFYxMS4yem01LjQgNi41YzEuNSAwIDMtLjMgMy0yLjEgMC0xLjYtMS40LTItMi44LTJoLTIuNHY0LjF6bS40IDYuN2MxLjYgMCAzLjEtLjQgMy4xLTIuMyAwLTEuOC0xLjMtMi4zLTIuOS0yLjNoLTIuN3Y0LjVoMi41em0xNS4zIDIuNmMtNSAwLTcuMy0zLjItNy4zLTcuOXMyLjUtOC4yIDcuNC04LjJjMy4xIDAgNi4xIDEuNCA2LjIgNC45SDEzOGMtLjItMS41LTEuMi0yLjQtMi43LTIuNC0zIDAtMy45IDMuMy0zLjkgNS43IDAgMi41LjkgNS4zIDMuOCA1LjMgMS41IDAgMi42LS44IDIuOS0yLjRoMy41Yy0uNCAzLjctMy4yIDUtNi40IDUiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjIuNS41aDM3djM3aC0zN3oiLz48cGF0aCBmaWxsPSIjZGIwMDExIiBkPSJNNTkuNiAzNy41IDc4LjEgMTkgNTkuNi41em0tMzcuMSAwTDQgMTkgMjIuNS41ek01OS42LjUgNDEgMTkgMjIuNS41em0tMzcuMSAzN0w0MSAxOWwxOC42IDE4LjV6Ii8+PC9zdmc+Cg==";
const mask = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjMuODkgMC4zNSAxMzcuNzEgMzcuMjkiPjxwYXRoIGQ9Ik05NC4zIDIwLjFoLTYuN3Y2LjZoLTMuNFYxMS4yaDMuNHY2LjNoNi43di02LjNoMy40djE1LjVoLTMuNHptMTEuNSA2LjljLTMuMyAwLTYuMS0xLjMtNi4yLTVoMy40YzAgMS43IDEgMi42IDIuOSAyLjYgMS40IDAgMi45LS43IDIuOS0yLjIgMC0xLjItMS4xLTEuNi0yLjgtMi4xbC0xLjEtLjNjLTIuNC0uNy00LjktMS43LTQuOS00LjQgMC0zLjUgMy4yLTQuNiA2LjItNC42czUuNiAxLjEgNS42IDQuNWgtMy40Yy0uMS0xLjQtLjktMi4yLTIuNS0yLjItMS4yIDAtMi41LjctMi41IDIgMCAxLjEgMSAxLjUgMy4yIDIuMmwxLjMuNGMyLjcuOCA0LjMgMS44IDQuMyA0LjMgMCAzLjUtMy40IDQuOC02LjQgNC44bTguMy0xNS44aDUuNGMxLjcgMCAyLjQgMCAzIC4yIDEuOS40IDMuMyAxLjcgMy4zIDMuN3MtMS4zIDMtMy4xIDMuNWMyLjEuNCAzLjYgMS41IDMuNiAzLjggMCAzLjUtMy41IDQuMy02LjIgNC4zSDExNFYxMS4yem01LjQgNi41YzEuNSAwIDMtLjMgMy0yLjEgMC0xLjYtMS40LTItMi44LTJoLTIuNHY0LjF6bS40IDYuN2MxLjYgMCAzLjEtLjQgMy4xLTIuMyAwLTEuOC0xLjMtMi4zLTIuOS0yLjNoLTIuN3Y0LjVoMi41em0xNS4zIDIuNmMtNSAwLTcuMy0zLjItNy4zLTcuOXMyLjUtOC4yIDcuNC04LjJjMy4xIDAgNi4xIDEuNCA2LjIgNC45SDEzOGMtLjItMS41LTEuMi0yLjQtMi43LTIuNC0zIDAtMy45IDMuMy0zLjkgNS43IDAgMi41LjkgNS4zIDMuOCA1LjMgMS41IDAgMi42LS44IDIuOS0yLjRoMy41Yy0uNCAzLjctMy4yIDUtNi40IDUiLz48cGF0aCBmaWxsPSIjZGIwMDExIiBkPSJNNTkuNiAzNy41IDc4LjEgMTkgNTkuNi41em0tMzcuMSAwTDQgMTkgMjIuNS41ek01OS42LjUgNDEgMTkgMjIuNS41em0tMzcuMSAzN0w0MSAxOWwxOC42IDE4LjV6Ii8+PC9zdmc+Cg==";

export type HsbcLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** HSBC Vietnam wordmark, brand colour #DB0011. The colour logo is made for light backgrounds. */
export function HsbcLogo({ height = 24, variant = "color", tint = "currentColor", alt = "HSBC Vietnam", style, ...props }: HsbcLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.693), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default HsbcLogo;
