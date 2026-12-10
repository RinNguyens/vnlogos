// Mantine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OCI+PHRpdGxlPk1hbnRpbmU8L3RpdGxlPjxwYXRoIGZpbGw9IiMzMzlhZjAiIGQ9Ik0yNTYgMTI4LjY2MUMyNTYgNTcuNjA0IDE5OC42OTMgMCAxMjguMDAyIDAgNTcuMzA3IDAgMCA1Ny42MDQgMCAxMjguNjYxYzAgNzEuMDU2IDU3LjMwNyAxMjguNjYyIDEyOCAxMjguNjYyczEyOC01Ny42MDYgMTI4LTEyOC42NjIiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTEwLjU3NiA2NC4xMTFhOS43IDkuNyAwIDAgMSA3LjIyNyAxLjgyIDc5IDc5IDAgMCAxIDExLjY4IDEwLjY4NWwuODc0Ljk5M2gyNy42MWM1LjM4NCAwIDkuNzQ0IDQuMzc0IDkuNzQ0IDkuNzc3IDAgNS4yODMtNC4xNzYgOS41ODMtOS4zODggOS43NzFsLS4zNTcuMDA3aC0xNS4yNWE3Ny42IDc3LjYgMCAwIDEgNi40MjYgMzEuMDg3IDc3LjYgNzcuNiAwIDAgMS01Ljk3OSAzMC4wM2wtLjQ0OCAxLjA1NGgxNS4yNDJjNS4zODYgMCA5Ljc0NyA0LjM3NiA5Ljc0NyA5Ljc3OCAwIDUuMjgyLTQuMTc4IDkuNTg0LTkuMzkgOS43NzJsLS4zNTcuMDA3SDEzMC4zNGE3OSA3OSAwIDAgMS0xMi41NDYgMTEuNjY2IDkuNzE1IDkuNzE1IDAgMCAxLTEzLjYzLTIuMDI3IDkuOCA5LjggMCAwIDEtMS42MjMtMy40NTEgOS44IDkuOCAwIDAgMSAxLjA5Ni03LjQwOSA5LjcgOS43IDAgMCAxIDIuNTUxLTIuODJjMTQuOTEtMTEuMTA3IDIzLjQ2OS0yOC4wOSAyMy40NjktNDYuNjAycy04LjU2LTM1LjQ5NC0yMy40NjktNDYuNjAyYTkuNyA5LjcgMCAwIDEtMi41NTQtMi44MiA5Ljg0IDkuODQgMCAwIDEgLjI4Ny0xMC41MjFsLjI0My0uMzQ2YTkuOCA5LjggMCAwIDEgNi40MTEtMy44NDltLTEuNzU1IDQ3LjQxYTE0LjQgMTQuNCAwIDAgMSA0LjcyOCAzLjI1OCAxNC42IDE0LjYgMCAwIDEgMy4xMDUgNC44NTcgMTQuOCAxNC44IDAgMCAxIC45OTUgNS42OTYgMTQuNjggMTQuNjggMCAwIDEtNC4zNSAxMC4wOTYgMTQuMzYgMTQuMzYgMCAwIDEtMTAuMDg0IDQuMTUyIDE0LjM2IDE0LjM2IDAgMCAxLTEwLjA4OC00LjE1MiAxNC42OCAxNC42OCAwIDAgMS00LjM0OS0xMC4wOTYgMTQuOCAxNC44IDAgMCAxIC45OTgtNS42OTYgMTQuNiAxNC42IDAgMCAxIDMuMTA1LTQuODU3IDE0LjQgMTQuNCAwIDAgMSA0LjcyNi0zLjI1NyAxNC4zIDE0LjMgMCAwIDEgMTEuMjE0IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU4Ij48ZGVmcz48bWFzayBpZD0ibWFudGluZS1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTgiPjxnIGZpbGw9IiMwMDAiPjx0aXRsZT5NYW50aW5lPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDEyOC42NjFDMjU2IDU3LjYwNCAxOTguNjkzIDAgMTI4LjAwMiAwIDU3LjMwNyAwIDAgNTcuNjA0IDAgMTI4LjY2MWMwIDcxLjA1NiA1Ny4zMDcgMTI4LjY2MiAxMjggMTI4LjY2MnMxMjgtNTcuNjA2IDEyOC0xMjguNjYyIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTExMC41NzYgNjQuMTExYTkuNyA5LjcgMCAwIDEgNy4yMjcgMS44MiA3OSA3OSAwIDAgMSAxMS42OCAxMC42ODVsLjg3NC45OTNoMjcuNjFjNS4zODQgMCA5Ljc0NCA0LjM3NCA5Ljc0NCA5Ljc3NyAwIDUuMjgzLTQuMTc2IDkuNTgzLTkuMzg4IDkuNzcxbC0uMzU3LjAwN2gtMTUuMjVhNzcuNiA3Ny42IDAgMCAxIDYuNDI2IDMxLjA4NyA3Ny42IDc3LjYgMCAwIDEtNS45NzkgMzAuMDNsLS40NDggMS4wNTRoMTUuMjQyYzUuMzg2IDAgOS43NDcgNC4zNzYgOS43NDcgOS43NzggMCA1LjI4Mi00LjE3OCA5LjU4NC05LjM5IDkuNzcybC0uMzU3LjAwN0gxMzAuMzRhNzkgNzkgMCAwIDEtMTIuNTQ2IDExLjY2NiA5LjcxNSA5LjcxNSAwIDAgMS0xMy42My0yLjAyNyA5LjggOS44IDAgMCAxLTEuNjIzLTMuNDUxIDkuOCA5LjggMCAwIDEgMS4wOTYtNy40MDkgOS43IDkuNyAwIDAgMSAyLjU1MS0yLjgyYzE0LjkxLTExLjEwNyAyMy40NjktMjguMDkgMjMuNDY5LTQ2LjYwMnMtOC41Ni0zNS40OTQtMjMuNDY5LTQ2LjYwMmE5LjcgOS43IDAgMCAxLTIuNTU0LTIuODIgOS44NCA5Ljg0IDAgMCAxIC4yODctMTAuNTIxbC4yNDMtLjM0NmE5LjggOS44IDAgMCAxIDYuNDExLTMuODQ5bS0xLjc1NSA0Ny40MWExNC40IDE0LjQgMCAwIDEgNC43MjggMy4yNTggMTQuNiAxNC42IDAgMCAxIDMuMTA1IDQuODU3IDE0LjggMTQuOCAwIDAgMSAuOTk1IDUuNjk2IDE0LjY4IDE0LjY4IDAgMCAxLTQuMzUgMTAuMDk2IDE0LjM2IDE0LjM2IDAgMCAxLTEwLjA4NCA0LjE1MiAxNC4zNiAxNC4zNiAwIDAgMS0xMC4wODgtNC4xNTIgMTQuNjggMTQuNjggMCAwIDEtNC4zNDktMTAuMDk2IDE0LjggMTQuOCAwIDAgMSAuOTk4LTUuNjk2IDE0LjYgMTQuNiAwIDAgMSAzLjEwNS00Ljg1NyAxNC40IDE0LjQgMCAwIDEgNC43MjYtMy4yNTcgMTQuMyAxNC4zIDAgMCAxIDExLjIxNCAwIi8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTgiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNtYW50aW5lLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MantineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mantine, brand colour #339AF0. */
export function MantineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mantine", style, ...props }: MantineLogoProps) {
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

export default MantineLogo;
