// Invision logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YwNiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTg3LjExMiA4Mi4zOGM4LjA5Ny0uMTE4IDE0LjU3Ny02Ljc1NyAxNC40OTktMTQuODU1LS4wNzktOC4wOTktNi42ODYtMTQuNjExLTE0Ljc4NS0xNC41NzJzLTE0LjY0MyA2LjYxNC0xNC42NDQgMTQuNzEzYTE0Ljc2NiAxNC43NjYgMCAwIDAgMTQuOTMgMTQuNzE1bS0zMC45NTYgNzguNzc2YTUwLjMgNTAuMyAwIDAgMC0xLjMyIDExLjA1YzAgMTIuOTUzIDcuMDI0IDIxLjU1NCAyMS45NTQgMjEuNTU0IDEyLjM4IDAgMjIuNDI1LTcuMzUyIDI5LjY0NS0xOS4yM2wtNC40MTQgMTcuNzE1aDI0LjU3NmwxNC4wNi01Ni4zMmMzLjUxMi0xNC4yNzUgMTAuMzExLTIxLjY3OCAyMC42MzMtMjEuNjc4IDguMTIgMCAxMy4xNjkgNS4wNDggMTMuMTY5IDEzLjM5NC4wNCAyLjY3NS0uMzMgNS4zNDEtMS4wOTYgNy45MDVsLTcuMjQgMjUuODk3YTM4LjcgMzguNyAwIDAgMC0xLjUzNSAxMC45NzdjMCAxMi4yODggNy4yNCAyMS4zIDIyLjM4NCAyMS4zIDEyLjk1NCAwIDIzLjI3Ni04LjMzNiAyOC45OC0yOC4zMTRsLTkuNjU3LTMuNzM4Yy00LjgzMyAxMy4zOTQtOSAxNS44MS0xMi4yODggMTUuODEtMy4yODcgMC01LjA1OS0yLjE5LTUuMDU5LTYuNTg0YTI5LjIgMjkuMiAwIDAgMSAxLjA5Ni02LjgxbDcuMDM1LTI1LjI0YTU1LjggNTUuOCAwIDAgMCAyLjQxNy0xNi4wMDZjMC0xOC44ODMtMTEuNDE4LTI4LjczMy0yNS4yNTItMjguNzMzLTEyLjk1NCAwLTI2LjEyMiAxMS42ODMtMzIuNzA3IDIzLjk4Mmw0LjgyMy0yMi4wNzhoLTM3LjUzbC01LjI3MyAxOS40NTZoMTcuNTcybC0xMC44MTMgNDMuMjU0Yy04LjUgMTguODgzLTI0LjEwNSAxOS4xOS0yNi4wNjEgMTguNzUtMy4yMTYtLjcyOC01LjI2NC0xLjk0Ni01LjI2NC02LjE0NS4wOTQtMy4zOTkuNjEtNi43NzMgMS41MzYtMTAuMDQ1bDE2LjQ2Ni02NS4zMjFINTUuMjk2bC01LjI2MyAxOS40NTZoMTcuMzM2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iaW52aXNpb24tbW9uby1jdXQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2Ij48ZyBmaWxsPSIjMDAwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNODcuMTEyIDgyLjM4YzguMDk3LS4xMTggMTQuNTc3LTYuNzU3IDE0LjQ5OS0xNC44NTUtLjA3OS04LjA5OS02LjY4Ni0xNC42MTEtMTQuNzg1LTE0LjU3MnMtMTQuNjQzIDYuNjE0LTE0LjY0NCAxNC43MTNhMTQuNzY2IDE0Ljc2NiAwIDAgMCAxNC45MyAxNC43MTVtLTMwLjk1NiA3OC43NzZhNTAuMyA1MC4zIDAgMCAwLTEuMzIgMTEuMDVjMCAxMi45NTMgNy4wMjQgMjEuNTU0IDIxLjk1NCAyMS41NTQgMTIuMzggMCAyMi40MjUtNy4zNTIgMjkuNjQ1LTE5LjIzbC00LjQxNCAxNy43MTVoMjQuNTc2bDE0LjA2LTU2LjMyYzMuNTEyLTE0LjI3NSAxMC4zMTEtMjEuNjc4IDIwLjYzMy0yMS42NzggOC4xMiAwIDEzLjE2OSA1LjA0OCAxMy4xNjkgMTMuMzk0LjA0IDIuNjc1LS4zMyA1LjM0MS0xLjA5NiA3LjkwNWwtNy4yNCAyNS44OTdhMzguNyAzOC43IDAgMCAwLTEuNTM1IDEwLjk3N2MwIDEyLjI4OCA3LjI0IDIxLjMgMjIuMzg0IDIxLjMgMTIuOTU0IDAgMjMuMjc2LTguMzM2IDI4Ljk4LTI4LjMxNGwtOS42NTctMy43MzhjLTQuODMzIDEzLjM5NC05IDE1LjgxLTEyLjI4OCAxNS44MS0zLjI4NyAwLTUuMDU5LTIuMTktNS4wNTktNi41ODRhMjkuMiAyOS4yIDAgMCAxIDEuMDk2LTYuODFsNy4wMzUtMjUuMjRhNTUuOCA1NS44IDAgMCAwIDIuNDE3LTE2LjAwNmMwLTE4Ljg4My0xMS40MTgtMjguNzMzLTI1LjI1Mi0yOC43MzMtMTIuOTU0IDAtMjYuMTIyIDExLjY4My0zMi43MDcgMjMuOTgybDQuODIzLTIyLjA3OGgtMzcuNTNsLTUuMjczIDE5LjQ1NmgxNy41NzJsLTEwLjgxMyA0My4yNTRjLTguNSAxOC44ODMtMjQuMTA1IDE5LjE5LTI2LjA2MSAxOC43NS0zLjIxNi0uNzI4LTUuMjY0LTEuOTQ2LTUuMjY0LTYuMTQ1LjA5NC0zLjM5OS42MS02Ljc3MyAxLjUzNi0xMC4wNDVsMTYuNDY2LTY1LjMyMUg1NS4yOTZsLTUuMjYzIDE5LjQ1NmgxNy4zMzZ6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNpbnZpc2lvbi1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type InvisionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Invision, brand colour #FF0066. */
export function InvisionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Invision", style, ...props }: InvisionLogoProps) {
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

export default InvisionLogo;
