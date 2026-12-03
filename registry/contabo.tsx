// Contabo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGFhZWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjMzNiAxLjgxNmE2Ljk1IDYuOTUgMCAwIDAtNi44NzkgNS44ODkgNy45IDcuOSAwIDAgMSAyLjI0LS40MTJBNC44NTUgNC44NTUgMCAwIDEgMTEuMzMgMy45MmE0Ljg1IDQuODUgMCAwIDEgMy40NSAxLjQ0IDQuOCA0LjggMCAwIDEgMS4xOTcgMi4wMSA4IDggMCAwIDEgLjg3NS0uMDY3aC4zM2E4IDggMCAwIDEgLjk3Ni4wNzYgNi45NSA2Ljk1IDAgMCAwLTYuODIyLTUuNTY0ek02Ljk5IDguMjI0QTYuOTgzIDYuOTgzIDAgMCAwIDAgMTUuMmE2Ljk4IDYuOTggMCAwIDAgNi45NzcgNi45NzYgNi45NyA2Ljk3IDAgMCAwIDQuOTMzLTIuMDNsMS41Ni0xLjU4MS0xLjQ4OC0xLjQ4OC0xLjU1IDEuNTgyYTQuODYgNC44NiAwIDAgMS0zLjQ1MiAxLjQzNkE0Ljg4IDQuODggMCAwIDEgMi4xMDQgMTUuMmE0Ljg3NyA0Ljg3NyAwIDAgMSA0Ljg3Ni00Ljg3MSA0Ljg2IDQuODYgMCAwIDEgMi44MTkuOTA0bC4wNC0uMDQzIDEuNDY2LTEuNDY1QTYuOTcgNi45NyAwIDAgMCA2Ljk5IDguMjI0bTEwLjA0IDBhNi45NyA2Ljk3IDAgMCAwLTQuOTM2IDIuMDQ3bC0xLjU5IDEuNTc0IDEuNDg4IDEuNDg5IDEuNTgtMS41ODRBNC44OCA0Ljg4IDAgMCAxIDIxLjkgMTUuMmE0Ljg4IDQuODggMCAwIDEtNC44NzcgNC44ODIgNC44NiA0Ljg2IDAgMCAxLTIuODMtLjkxNGwtLjA0NS4wNDZzLTEuMDc4IDEuMDk2LTEuNDM3IDEuNDY3YTYuOTUgNi45NSAwIDAgMCA0LjMxMiAxLjUwNEE2Ljk4MyA2Ljk4MyAwIDAgMCAyNCAxNS4yMDVhNi45NSA2Ljk1IDAgMCAwLTIuMDQtNC45MzMgNi45NiA2Ljk2IDAgMCAwLTQuOTMtMi4wNDd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzM2IDEuODE2YTYuOTUgNi45NSAwIDAgMC02Ljg3OSA1Ljg4OSA3LjkgNy45IDAgMCAxIDIuMjQtLjQxMkE0Ljg1NSA0Ljg1NSAwIDAgMSAxMS4zMyAzLjkyYTQuODUgNC44NSAwIDAgMSAzLjQ1IDEuNDQgNC44IDQuOCAwIDAgMSAxLjE5NyAyLjAxIDggOCAwIDAgMSAuODc1LS4wNjdoLjMzYTggOCAwIDAgMSAuOTc2LjA3NiA2Ljk1IDYuOTUgMCAwIDAtNi44MjItNS41NjR6TTYuOTkgOC4yMjRBNi45ODMgNi45ODMgMCAwIDAgMCAxNS4yYTYuOTggNi45OCAwIDAgMCA2Ljk3NyA2Ljk3NiA2Ljk3IDYuOTcgMCAwIDAgNC45MzMtMi4wM2wxLjU2LTEuNTgxLTEuNDg4LTEuNDg4LTEuNTUgMS41ODJhNC44NiA0Ljg2IDAgMCAxLTMuNDUyIDEuNDM2QTQuODggNC44OCAwIDAgMSAyLjEwNCAxNS4yYTQuODc3IDQuODc3IDAgMCAxIDQuODc2LTQuODcxIDQuODYgNC44NiAwIDAgMSAyLjgxOS45MDRsLjA0LS4wNDMgMS40NjYtMS40NjVBNi45NyA2Ljk3IDAgMCAwIDYuOTkgOC4yMjRtMTAuMDQgMGE2Ljk3IDYuOTcgMCAwIDAtNC45MzYgMi4wNDdsLTEuNTkgMS41NzQgMS40ODggMS40ODkgMS41OC0xLjU4NEE0Ljg4IDQuODggMCAwIDEgMjEuOSAxNS4yYTQuODggNC44OCAwIDAgMS00Ljg3NyA0Ljg4MiA0Ljg2IDQuODYgMCAwIDEtMi44My0uOTE0bC0uMDQ1LjA0NnMtMS4wNzggMS4wOTYtMS40MzcgMS40NjdhNi45NSA2Ljk1IDAgMCAwIDQuMzEyIDEuNTA0QTYuOTgzIDYuOTgzIDAgMCAwIDI0IDE1LjIwNWE2Ljk1IDYuOTUgMCAwIDAtMi4wNC00LjkzMyA2Ljk2IDYuOTYgMCAwIDAtNC45My0yLjA0N3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
