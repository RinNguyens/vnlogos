// Superset logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSIjNDg0ODQ4IiBkPSJNMTkwLjIxOSAwYy0yMS45NSAwLTQyLjE3IDEyLjM0OS02MS43MSAzMy45MjVDMTA5LjMwNyAxMi4wMSA4OC43NDkgMCA2NS43OCAwIDI3Ljc1MSAwIDAgMjcuMTQgMCA2My42NzhzMjcuNzUgNjMuMzM4IDY1Ljc4MSA2My4zMzhjMjMuMzc1IDAgNDEuNDktMTAuOTU4IDYxLjcxLTMyLjgwNiAxOS41NDEgMjEuOTE2IDM5LjQyMSAzMi44NzQgNjIuNzI4IDMyLjg3NCAzOC4wMy0uMDY4IDY1Ljc4MS0yNi43NjcgNjUuNzgxLTYzLjQwNkMyNTYgMjcuMDM4IDIyOC4yNSAwIDE5MC4yMTkgME02Ni4wNTIgODguNjhjLTE2LjExNCAwLTI1LjcxNS0xMC42MTgtMjUuNzE1LTI0LjY2M3M5LjYwMS0yNC45NjkgMjUuNzE1LTI0Ljk2OWMxMy41NyAwIDI0LjY2NCAxMC45MjQgMzYuNjc0IDI1LjY0Ny0xMS4zMzEgMTMuNzA2LTIzLjMwNyAyMy45ODYtMzYuNjc0IDIzLjk4Nm0xMjMuMDEzIDBjLTEzLjM2NiAwLTI0LjY2My0xMC42MTgtMzYuNjczLTI0LjY2MyAxMi4zNS0xNC43MjQgMjIuOTY4LTI0Ljk2OSAzNi42NzMtMjQuOTY5IDE2LjExNSAwIDI1LjYxNCAxMS4wNiAyNS42MTQgMjQuOTY5cy05LjQ5OSAyNC42NjQtMjUuNjE0IDI0LjY2NCIvPjxwYXRoIGZpbGw9IiMyMGE3YzkiIGQ9Im0xNTYuMTI0IDExNy45NTggMjUuNTgtMzAuNTMzYy0xMC4xNzgtMy4wNTMtMTkuNTc1LTEyLjIxMy0yOS4zMTItMjMuNTc4bC0yNC45IDMwLjM2M2ExMTEuOSAxMTEuOSAwIDAgMCAyOC42MzIgMjMuNzQ4bS0yNy42MTUtODQuMDY3YTExNS4xIDExNS4xIDAgMCAwLTI4LjQ2My0yNC4yOUw3NC40MzIgNDAuNDczYzkuNzM3IDMuMzkyIDE4LjM1NCAxMi4xNDUgMjcuNTEzIDIzLjMwNmwxLjAxOC43MTN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTkwLjIxOSAwYy0yMS45NSAwLTQyLjE3IDEyLjM0OS02MS43MSAzMy45MjVDMTA5LjMwNyAxMi4wMSA4OC43NDkgMCA2NS43OCAwIDI3Ljc1MSAwIDAgMjcuMTQgMCA2My42NzhzMjcuNzUgNjMuMzM4IDY1Ljc4MSA2My4zMzhjMjMuMzc1IDAgNDEuNDktMTAuOTU4IDYxLjcxLTMyLjgwNiAxOS41NDEgMjEuOTE2IDM5LjQyMSAzMi44NzQgNjIuNzI4IDMyLjg3NCAzOC4wMy0uMDY4IDY1Ljc4MS0yNi43NjcgNjUuNzgxLTYzLjQwNkMyNTYgMjcuMDM4IDIyOC4yNSAwIDE5MC4yMTkgME02Ni4wNTIgODguNjhjLTE2LjExNCAwLTI1LjcxNS0xMC42MTgtMjUuNzE1LTI0LjY2M3M5LjYwMS0yNC45NjkgMjUuNzE1LTI0Ljk2OWMxMy41NyAwIDI0LjY2NCAxMC45MjQgMzYuNjc0IDI1LjY0Ny0xMS4zMzEgMTMuNzA2LTIzLjMwNyAyMy45ODYtMzYuNjc0IDIzLjk4Nm0xMjMuMDEzIDBjLTEzLjM2NiAwLTI0LjY2My0xMC42MTgtMzYuNjczLTI0LjY2MyAxMi4zNS0xNC43MjQgMjIuOTY4LTI0Ljk2OSAzNi42NzMtMjQuOTY5IDE2LjExNSAwIDI1LjYxNCAxMS4wNiAyNS42MTQgMjQuOTY5cy05LjQ5OSAyNC42NjQtMjUuNjE0IDI0LjY2NCIvPjxwYXRoIGZpbGw9IiMyMGE3YzkiIGQ9Im0xNTYuMTI0IDExNy45NTggMjUuNTgtMzAuNTMzYy0xMC4xNzgtMy4wNTMtMTkuNTc1LTEyLjIxMy0yOS4zMTItMjMuNTc4bC0yNC45IDMwLjM2M2ExMTEuOSAxMTEuOSAwIDAgMCAyOC42MzIgMjMuNzQ4bS0yNy42MTUtODQuMDY3YTExNS4xIDExNS4xIDAgMCAwLTI4LjQ2My0yNC4yOUw3NC40MzIgNDAuNDczYzkuNzM3IDMuMzkyIDE4LjM1NCAxMi4xNDUgMjcuNTEzIDIzLjMwNmwxLjAxOC43MTN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xOTAuMjE5IDBjLTIxLjk1IDAtNDIuMTcgMTIuMzQ5LTYxLjcxIDMzLjkyNUMxMDkuMzA3IDEyLjAxIDg4Ljc0OSAwIDY1Ljc4IDAgMjcuNzUxIDAgMCAyNy4xNCAwIDYzLjY3OHMyNy43NSA2My4zMzggNjUuNzgxIDYzLjMzOGMyMy4zNzUgMCA0MS40OS0xMC45NTggNjEuNzEtMzIuODA2IDE5LjU0MSAyMS45MTYgMzkuNDIxIDMyLjg3NCA2Mi43MjggMzIuODc0IDM4LjAzLS4wNjggNjUuNzgxLTI2Ljc2NyA2NS43ODEtNjMuNDA2QzI1NiAyNy4wMzggMjI4LjI1IDAgMTkwLjIxOSAwTTY2LjA1MiA4OC42OGMtMTYuMTE0IDAtMjUuNzE1LTEwLjYxOC0yNS43MTUtMjQuNjYzczkuNjAxLTI0Ljk2OSAyNS43MTUtMjQuOTY5YzEzLjU3IDAgMjQuNjY0IDEwLjkyNCAzNi42NzQgMjUuNjQ3LTExLjMzMSAxMy43MDYtMjMuMzA3IDIzLjk4Ni0zNi42NzQgMjMuOTg2bTEyMy4wMTMgMGMtMTMuMzY2IDAtMjQuNjYzLTEwLjYxOC0zNi42NzMtMjQuNjYzIDEyLjM1LTE0LjcyNCAyMi45NjgtMjQuOTY5IDM2LjY3My0yNC45NjkgMTYuMTE1IDAgMjUuNjE0IDExLjA2IDI1LjYxNCAyNC45NjlzLTkuNDk5IDI0LjY2NC0yNS42MTQgMjQuNjY0Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTU2LjEyNCAxMTcuOTU4IDI1LjU4LTMwLjUzM2MtMTAuMTc4LTMuMDUzLTE5LjU3NS0xMi4yMTMtMjkuMzEyLTIzLjU3OGwtMjQuOSAzMC4zNjNhMTExLjkgMTExLjkgMCAwIDAgMjguNjMyIDIzLjc0OG0tMjcuNjE1LTg0LjA2N2ExMTUuMSAxMTUuMSAwIDAgMC0yOC40NjMtMjQuMjlMNzQuNDMyIDQwLjQ3M2M5LjczNyAzLjM5MiAxOC4zNTQgMTIuMTQ1IDI3LjUxMyAyMy4zMDZsMS4wMTguNzEzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ApacheSupersetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Superset, brand colour #484848. */
export function ApacheSupersetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Superset", style, ...props }: ApacheSupersetLogoProps) {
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

export default ApacheSupersetLogo;
