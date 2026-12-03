// Quarkus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzQ2OTVlYiIgZD0iTTIxMy41NTQgMGMyMy40MTguMDggNDIuMzc3IDE5LjA1MiA0Mi40NDMgNDIuNDd2MTcxLjA4NGMtLjA2NiAyMy40MjgtMTkuMDQyIDQyLjQwNC00Mi40NyA0Mi40N2gtMjUuNDM5bC0xMS42NjEtMjguMzE4aDM3LjEyN2M3Ljc3NC0uMSAxNC4wNTEtNi4zNzggMTQuMTUyLTE0LjE1MlY0Mi40N2MtLjEtNy43NzQtNi4zNzgtMTQuMDUxLTE0LjE1Mi0xNC4xNTJINDIuNDdjLTcuNzc0LjEtMTQuMDUxIDYuMzc4LTE0LjE1MiAxNC4xNTJ2MTcxLjA4NGMuMSA3Ljc3NCA2LjM3OCAxNC4wNTEgMTQuMTUyIDE0LjE1Mmg2Mi42MDdsMjIuOTM1LTQ4LjQ5NCAzMS42MjUgNzYuODEySDQyLjQ3QzE5LjA0MiAyNTUuOTU4LjA2NiAyMzYuOTgyIDAgMjEzLjU1NFY0Mi40N0MuMDY2IDE5LjA0MiAxOS4wNDIuMDY2IDQyLjQ3IDB6bS00My45ODMgMTM5LjcyN3Y0NS41MWwtMzkuNDE3LTIyLjc0OHpNODYuNDUzIDk0LjIxOHY0NS41MWwtMzkuNDE4LTIyLjc2MnptODAuOTc2LTQ5LjIzMXY0NS41MWwtMzkuNDE3LTIyLjc2MnoiLz48cGF0aCBmaWxsPSIjZmYwMDRhIiBkPSJtODYuNDUzIDEzOS43MjcgMzkuNDE3IDIyLjc2Mi0zOS40MTcgMjIuNzQ4em04My4xMTgtNDUuNTA5IDM5LjQxOCAyMi43NDgtMzkuNDE4IDIyLjc2MXpNODguNTk1IDQ0Ljk4N2wzOS40MTcgMjIuNzQ4LTM5LjQxNyAyMi43NjF6Ii8+PHBhdGggZmlsbD0iIzA5MTMxMyIgZD0ibTg2LjQ1MyA5NC4yMTggMzkuNDE3IDIyLjc0OHY0NS41MjNsLTM5LjQxNy0yMi43NjJ6bTgzLjExOCAwdjQ1LjUxbC0zOS40MTcgMjIuNzZ2LTQ1LjUyMnptLTQxLjU1OS0yNi40ODMgMzkuNDE3IDIyLjc2MS0zOS40MTcgMjIuNzYxLTM5LjQxNy0yMi43NnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzQ2OTVlYiIgZD0iTTIxMy41NTQgMGMyMy40MTguMDggNDIuMzc3IDE5LjA1MiA0Mi40NDMgNDIuNDd2MTcxLjA4NGMtLjA2NiAyMy40MjgtMTkuMDQyIDQyLjQwNC00Mi40NyA0Mi40N2gtMjUuNDM5bC0xMS42NjEtMjguMzE4aDM3LjEyN2M3Ljc3NC0uMSAxNC4wNTEtNi4zNzggMTQuMTUyLTE0LjE1MlY0Mi40N2MtLjEtNy43NzQtNi4zNzgtMTQuMDUxLTE0LjE1Mi0xNC4xNTJINDIuNDdjLTcuNzc0LjEtMTQuMDUxIDYuMzc4LTE0LjE1MiAxNC4xNTJ2MTcxLjA4NGMuMSA3Ljc3NCA2LjM3OCAxNC4wNTEgMTQuMTUyIDE0LjE1Mmg2Mi42MDdsMjIuOTM1LTQ4LjQ5NCAzMS42MjUgNzYuODEySDQyLjQ3QzE5LjA0MiAyNTUuOTU4LjA2NiAyMzYuOTgyIDAgMjEzLjU1NFY0Mi40N0MuMDY2IDE5LjA0MiAxOS4wNDIuMDY2IDQyLjQ3IDB6bS00My45ODMgMTM5LjcyN3Y0NS41MWwtMzkuNDE3LTIyLjc0OHpNODYuNDUzIDk0LjIxOHY0NS41MWwtMzkuNDE4LTIyLjc2MnptODAuOTc2LTQ5LjIzMXY0NS41MWwtMzkuNDE3LTIyLjc2MnoiLz48cGF0aCBmaWxsPSIjZmYwMDRhIiBkPSJtODYuNDUzIDEzOS43MjcgMzkuNDE3IDIyLjc2Mi0zOS40MTcgMjIuNzQ4em04My4xMTgtNDUuNTA5IDM5LjQxOCAyMi43NDgtMzkuNDE4IDIyLjc2MXpNODguNTk1IDQ0Ljk4N2wzOS40MTcgMjIuNzQ4LTM5LjQxNyAyMi43NjF6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTg2LjQ1MyA5NC4yMTggMzkuNDE3IDIyLjc0OHY0NS41MjNsLTM5LjQxNy0yMi43NjJ6bTgzLjExOCAwdjQ1LjUxbC0zOS40MTcgMjIuNzZ2LTQ1LjUyMnptLTQxLjU1OS0yNi40ODMgMzkuNDE3IDIyLjc2MS0zOS40MTcgMjIuNzYxLTM5LjQxNy0yMi43NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy45ODEgMEEzLjk5MyAzLjk5MyAwIDAgMCAwIDMuOTgxVjIwLjAyQTMuOTkzIDMuOTkzIDAgMCAwIDMuOTgxIDI0aDEwLjk4M0wxMiAxNi44bC0yLjE1IDQuNTQ2SDMuOThjLS43MiAwLTEuMzI3LS42MDgtMS4zMjctMS4zMjdWMy45OGMwLS43Mi42MDgtMS4zMjcgMS4zMjctMS4zMjdoMTYuMDRjLjcyIDAgMS4zMjcuNjA4IDEuMzI3IDEuMzI3djE2LjA0YzAgLjcyLS42MDggMS4zMjctMS4zMjcgMS4zMjdoLTMuNDhMMTcuNjMgMjRoMi4zODhBMy45OTMgMy45OTMgMCAwIDAgMjQgMjAuMDE5VjMuOThBMy45OTMgMy45OTMgMCAwIDAgMjAuMDE5IDB6bTQuMzI0IDQuMjE3djMuODU4bDMuMzQxLTEuOTN6bTcuMzkgMC0zLjM0MSAxLjkyOSAzLjM0IDEuOTI5ek0xMiA2LjM1IDguMzA1IDguNDgzIDEyIDEwLjYxN2wzLjY5NS0yLjEzNHpNOC4xMDQgOC44MzJ2NC4yNjZsMy42OTUgMi4xMzN2LTQuMjY2em03Ljc5MiAwTDEyLjIgMTAuOTY1djQuMjY2bDMuNjk1LTIuMTMzem0tOC4xNDYuMjA0LTMuMzQgMS45MyAzLjM0IDEuOTI4em04LjUgMHYzLjg1OGwzLjM0LTEuOTI5em0tOC4xNDYgNC40N3YzLjg1OWwzLjM0MS0xLjkzem03Ljc5MiAwLTMuMzQxIDEuOTMgMy4zNCAxLjkyOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type QuarkusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Quarkus, brand colour #4695EB. */
export function QuarkusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Quarkus", style, ...props }: QuarkusLogoProps) {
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

export default QuarkusLogo;
