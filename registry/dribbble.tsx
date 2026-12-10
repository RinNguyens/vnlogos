// Dribbble logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2U3NGQ4OSIgZD0iTTEyOCA4LjVjNjYgMCAxMTkuNCA1My40IDExOS40IDExOS4zUzE5NCAyNDcuMiAxMjggMjQ3LjIgOC42IDE5My44IDguNiAxMjcuOSA2MiA4LjUgMTI4IDguNSIvPjxwYXRoIGZpbGw9IiNiMjIxNWEiIGQ9Ik0xMjggMjU1LjdjLTcwLjYgMC0xMjgtNTcuMy0xMjgtMTI3LjhDMCA1Ny4zIDU3LjQgMCAxMjggMHMxMjggNTcuMyAxMjggMTI3LjgtNTcuNCAxMjcuOS0xMjggMTI3LjltMTA3LjktMTEwLjRjLTMuNy0xLjItMzMuOC0xMC4xLTY4LjEtNC43IDE0LjMgMzkuMiAyMC4xIDcxLjIgMjEuMiA3Ny44IDI0LjYtMTYuNSA0Mi4xLTQyLjcgNDYuOS03My4xbS02NS4yIDgzLjJjLTEuNi05LjYtOC00My0yMy4zLTgyLjgtLjIuMS0uNS4yLS43LjItNjEuNyAyMS41LTgzLjggNjQuMi04NS44IDY4LjIgMTguNSAxNC40IDQxLjggMjMgNjcuMSAyMyAxNS4xLjEgMjkuNi0zIDQyLjctOC42TTQ2LjggMjAxYzIuNS00LjIgMzIuNS01My44IDg4LjktNzIuMSAxLjQtLjUgMi45LS45IDQuMy0xLjMtMi43LTYuMi01LjctMTIuNC04LjktMTguNS01NC42IDE2LjMtMTA3LjYgMTUuNi0xMTIuNCAxNS41IDAgMS4xLS4xIDIuMi0uMSAzLjMuMSAyOC4xIDEwLjcgNTMuNyAyOC4yIDczLjFNMjEgMTA1LjZjNC45LjEgNDkuOS4zIDEwMS4xLTEzLjNDMTA0IDYwLjEgODQuNCAzMy4xIDgxLjYgMjkuMiA1MC45IDQzLjYgMjguMSA3MS44IDIxIDEwNS42bTgxLjQtODMuOGMzIDQgMjIuOSAzMSA0MC44IDYzLjkgMzguOS0xNC42IDU1LjMtMzYuNiA1Ny4zLTM5LjQtMTkuMy0xNy4xLTQ0LjctMjcuNS03Mi41LTI3LjUtOC44IDAtMTcuNCAxLjEtMjUuNiAzbTExMC4yIDM3LjFjLTIuMyAzLjEtMjAuNiAyNi42LTYxIDQzLjEgMi41IDUuMiA1IDEwLjUgNy4zIDE1LjguOCAxLjkgMS42IDMuOCAyLjQgNS42IDM2LjQtNC42IDcyLjUgMi44IDc2LjEgMy41LS4zLTI1LjctOS41LTQ5LjQtMjQuOC02OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjRDNS4zODUgMjQgMCAxOC42MTUgMCAxMlM1LjM4NSAwIDEyIDBzMTIgNS4zODUgMTIgMTItNS4zODUgMTItMTIgMTJtMTAuMTItMTAuMzU4Yy0uMzUtLjExLTMuMTctLjk1My02LjM4NC0uNDM4IDEuMzQgMy42ODQgMS44ODcgNi42ODQgMS45OTIgNy4zMDhhMTAuMjggMTAuMjggMCAwIDAgNC4zOTUtNi44N3ptLTYuMTE1IDcuODA4Yy0uMTUzLS45LS43NS00LjAzMi0yLjE5LTcuNzdsLS4wNjYuMDJjLTUuNzkgMi4wMTUtNy44NiA2LjAyNS04LjA0IDYuNGExMC4xNiAxMC4xNiAwIDAgMCA2LjI5IDIuMTY2YzEuNDIgMCAyLjc3LS4yOSA0LS44MTR6bS0xMS42Mi0yLjU4Yy4yMzItLjQgMy4wNDUtNS4wNTUgOC4zMzItNi43NjVxLjIwMi0uMDY3LjQwNS0uMTItLjM5Mi0uODc5LS44MzItMS43NEM3LjE3IDExLjc3NSAyLjIwNiAxMS43MSAxLjc1NiAxMS43bC0uMDA0LjMxMmMwIDIuNjMzLjk5OCA1LjAzNyAyLjYzNCA2Ljg1NXptLTIuNDItOC45NTVjLjQ2LjAwOCA0LjY4My4wMjYgOS40NzctMS4yNDhhNjYgNjYgMCAwIDAtMy44LTUuOTI4IDEwLjI4IDEwLjI4IDAgMCAwLTUuNjc2IDcuMTd6TTkuNiAyLjA1MmMuMjgyLjM4IDIuMTQ1IDIuOTE0IDMuODIyIDYgMy42NDUtMS4zNjUgNS4xOS0zLjQ0IDUuMzczLTMuNzAyQTEwLjIgMTAuMiAwIDAgMCAxMiAxLjc2NGMtLjgyNSAwLTEuNjMuMS0yLjQuMjg1em0xMC4zMzUgMy40ODNjLS4yMTguMjktMS45MzUgMi40OTMtNS43MjQgNC4wNC4yNC40OS40Ny45ODUuNjggMS40ODYuMDguMTguMTUuMzYuMjIuNTMgMy40MS0uNDMgNi44LjI2IDcuMTQuMzMtLjAyLTIuNDItLjg4LTQuNjQtMi4zMS02LjM4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DribbbleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dribbble, brand colour #EA4C89. */
export function DribbbleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dribbble", style, ...props }: DribbbleLogoProps) {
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

export default DribbbleLogo;
