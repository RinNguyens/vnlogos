// Contabo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGFhZWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjMzNiAxLjgxNmE2Ljk1IDYuOTUgMCAwIDAtNi44NzkgNS44ODkgNy45IDcuOSAwIDAgMSAyLjI0LS40MTJBNC44NTUgNC44NTUgMCAwIDEgMTEuMzMgMy45MmE0Ljg1IDQuODUgMCAwIDEgMy40NSAxLjQ0IDQuOCA0LjggMCAwIDEgMS4xOTcgMi4wMSA4IDggMCAwIDEgLjg3NS0uMDY3aC4zM2E4IDggMCAwIDEgLjk3Ni4wNzYgNi45NSA2Ljk1IDAgMCAwLTYuODIyLTUuNTY0ek02Ljk5IDguMjI0QTYuOTgzIDYuOTgzIDAgMCAwIDAgMTUuMmE2Ljk4IDYuOTggMCAwIDAgNi45NzcgNi45NzYgNi45NyA2Ljk3IDAgMCAwIDQuOTMzLTIuMDNsMS41Ni0xLjU4MS0xLjQ4OC0xLjQ4OC0xLjU1IDEuNTgyYTQuODYgNC44NiAwIDAgMS0zLjQ1MiAxLjQzNkE0Ljg4IDQuODggMCAwIDEgMi4xMDQgMTUuMmE0Ljg3NyA0Ljg3NyAwIDAgMSA0Ljg3Ni00Ljg3MSA0Ljg2IDQuODYgMCAwIDEgMi44MTkuOTA0bC4wNC0uMDQzIDEuNDY2LTEuNDY1QTYuOTcgNi45NyAwIDAgMCA2Ljk5IDguMjI0bTEwLjA0IDBhNi45NyA2Ljk3IDAgMCAwLTQuOTM2IDIuMDQ3bC0xLjU5IDEuNTc0IDEuNDg4IDEuNDg5IDEuNTgtMS41ODRBNC44OCA0Ljg4IDAgMCAxIDIxLjkgMTUuMmE0Ljg4IDQuODggMCAwIDEtNC44NzcgNC44ODIgNC44NiA0Ljg2IDAgMCAxLTIuODMtLjkxNGwtLjA0NS4wNDZzLTEuMDc4IDEuMDk2LTEuNDM3IDEuNDY3YTYuOTUgNi45NSAwIDAgMCA0LjMxMiAxLjUwNEE2Ljk4MyA2Ljk4MyAwIDAgMCAyNCAxNS4yMDVhNi45NSA2Ljk1IDAgMCAwLTIuMDQtNC45MzMgNi45NiA2Ljk2IDAgMCAwLTQuOTMtMi4wNDd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzQgMS44MkE2Ljk1IDYuOTUgMCAwIDAgNC40NiA3LjdhOCA4IDAgMCAxIDIuMjQtLjQyIDQuOSA0LjkgMCAwIDEgNC42My0zLjM3IDUgNSAwIDAgMSAzLjQ1IDEuNDQgNSA1IDAgMCAxIDEuMiAyLjAxIDggOCAwIDAgMSAuODctLjA3aC4zM2E4IDggMCAwIDEgLjk4LjA4IDYuOTUgNi45NSAwIDAgMC02LjgyLTUuNTd6bS00LjM1IDYuNEE3IDcgMCAwIDAgMCAxNS4yYTcgNyAwIDAgMCA2Ljk4IDYuOTggNyA3IDAgMCAwIDQuOTMtMi4wM2wxLjU2LTEuNTktMS40OS0xLjQ4LTEuNTUgMS41OGE1IDUgMCAwIDEtMy40NSAxLjQzQTQuOSA0LjkgMCAwIDEgMi4xIDE1LjJhNC45IDQuOSAwIDAgMSA0Ljg4LTQuODcgNSA1IDAgMCAxIDIuODIuOWwuMDQtLjA0IDEuNDYtMS40NkE3IDcgMCAwIDAgNyA4LjIzbTEwLjA0IDBhNyA3IDAgMCAwLTQuOTQgMi4wNGwtMS41OSAxLjU4IDEuNSAxLjQ4IDEuNTctMS41OGE0Ljg4IDQuODggMCAwIDEgOC4zMyAzLjQ1IDQuOSA0LjkgMCAwIDEtNC44OCA0Ljg4IDUgNSAwIDAgMS0yLjgzLS45MWwtLjA0LjA0LTEuNDQgMS40N2E3IDcgMCAwIDAgNC4zMSAxLjVBNyA3IDAgMCAwIDI0IDE1LjIyYTcgNyAwIDAgMC0yLjA0LTQuOTQgNyA3IDAgMCAwLTQuOTMtMi4wNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ContaboLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Contabo, brand colour #00AAEB. */
export function ContaboLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Contabo", style, ...props }: ContaboLogoProps) {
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

export default ContaboLogo;
