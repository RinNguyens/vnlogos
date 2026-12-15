// ngrok logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxZjFlMzciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4Ljk1IDcuNnY2LjcxaDEuNDZ2LTEuNjlsMS42MSAxLjdIMjR2LS4wOWwtMi4xMi0yLjE1IDItMS44NXYtLjA3aC0xLjkzbC0xLjU0IDEuNVY3LjZ6TTE2LjAyIDEwYTIuNiAyLjYgMCAwIDAtMS43OS42NCAyIDIgMCAwIDAtLjcgMS41NmMwIC43NS4zMSAxLjI5LjcgMS42NC41My40OCAxLjIyLjYzIDEuNzcuNjIuNjYgMCAxLjM0LS4xOSAxLjgtLjYyYTIuMSAyLjEgMCAwIDAgLjcyLTEuNmMwLS43My0uMzEtMS4yNS0uNzEtMS42YTIuNyAyLjcgMCAwIDAtMS43OS0uNjNtLTkuMDYuMDRjLTEuMTkgMC0yLjEuOTctMi4xIDIuMjUgMCAxLjMuOSAyLjEgMi4wMyAyLjEuNjYgMCAuOTgtLjI1IDEuMy0uNTV2MS4ySDYuODRMNS44IDE2LjJ2LjJoMy44NnYtNi4yNEg4LjJ2LjQ0YTEuNiAxLjYgMCAwIDAtMS4yNC0uNTVtLTQuOC4xLS43Ljh2LS43OEgwdjQuMTVoMS40NnYtMi44aDEuNXYyLjhoMS40NnYtMi42YzAtLjU0LS4xLS44MS0uMy0xLjA1YTEuNCAxLjQgMCAwIDAtLjkyLS41MXptOC4xLjAxdjQuMTVoMS40OHYtMi43OGgxLjA2bDEuMTctMS4zMXYtLjA2aC0xLjZsLS42NC43MnYtLjcyem0tMi45NCAxLjEyYy41IDAgLjk2LjQ0Ljk1Ljk0YS45Ni45NiAwIDAgMS0uOTUuOTUuOTQuOTQgMCAwIDEtLjk0LS45NGMwLS41My40NC0uOTUuOTQtLjk1bTguNyAwYy41MyAwIC45NC40My45NS45NS0uMDMuNTQtLjQyLjk1LS45NS45NXMtLjkzLS40Mi0uOTUtLjk1YS45Ni45NiAwIDAgMSAuOTUtLjk1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4Ljk1IDcuNnY2LjcxaDEuNDZ2LTEuNjlsMS42MSAxLjdIMjR2LS4wOWwtMi4xMi0yLjE1IDItMS44NXYtLjA3aC0xLjkzbC0xLjU0IDEuNVY3LjZ6TTE2LjAyIDEwYTIuNiAyLjYgMCAwIDAtMS43OS42NCAyIDIgMCAwIDAtLjcgMS41NmMwIC43NS4zMSAxLjI5LjcgMS42NC41My40OCAxLjIyLjYzIDEuNzcuNjIuNjYgMCAxLjM0LS4xOSAxLjgtLjYyYTIuMSAyLjEgMCAwIDAgLjcyLTEuNmMwLS43My0uMzEtMS4yNS0uNzEtMS42YTIuNyAyLjcgMCAwIDAtMS43OS0uNjNtLTkuMDYuMDRjLTEuMTkgMC0yLjEuOTctMi4xIDIuMjUgMCAxLjMuOSAyLjEgMi4wMyAyLjEuNjYgMCAuOTgtLjI1IDEuMy0uNTV2MS4ySDYuODRMNS44IDE2LjJ2LjJoMy44NnYtNi4yNEg4LjJ2LjQ0YTEuNiAxLjYgMCAwIDAtMS4yNC0uNTVtLTQuOC4xLS43Ljh2LS43OEgwdjQuMTVoMS40NnYtMi44aDEuNXYyLjhoMS40NnYtMi42YzAtLjU0LS4xLS44MS0uMy0xLjA1YTEuNCAxLjQgMCAwIDAtLjkyLS41MXptOC4xLjAxdjQuMTVoMS40OHYtMi43OGgxLjA2bDEuMTctMS4zMXYtLjA2aC0xLjZsLS42NC43MnYtLjcyem0tMi45NCAxLjEyYy41IDAgLjk2LjQ0Ljk1Ljk0YS45Ni45NiAwIDAgMS0uOTUuOTUuOTQuOTQgMCAwIDEtLjk0LS45NGMwLS41My40NC0uOTUuOTQtLjk1bTguNyAwYy41MyAwIC45NC40My45NS45NS0uMDMuNTQtLjQyLjk1LS45NS45NXMtLjkzLS40Mi0uOTUtLjk1YS45Ni45NiAwIDAgMSAuOTUtLjk1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguOTUgNy42djYuNzFoMS40NnYtMS42OWwxLjYxIDEuN0gyNHYtLjA5bC0yLjEyLTIuMTUgMi0xLjg1di0uMDdoLTEuOTNsLTEuNTQgMS41VjcuNnpNMTYuMDIgMTBhMi42IDIuNiAwIDAgMC0xLjc5LjY0IDIgMiAwIDAgMC0uNyAxLjU2YzAgLjc1LjMxIDEuMjkuNyAxLjY0LjUzLjQ4IDEuMjIuNjMgMS43Ny42Mi42NiAwIDEuMzQtLjE5IDEuOC0uNjJhMi4xIDIuMSAwIDAgMCAuNzItMS42YzAtLjczLS4zMS0xLjI1LS43MS0xLjZhMi43IDIuNyAwIDAgMC0xLjc5LS42M20tOS4wNi4wNGMtMS4xOSAwLTIuMS45Ny0yLjEgMi4yNSAwIDEuMy45IDIuMSAyLjAzIDIuMS42NiAwIC45OC0uMjUgMS4zLS41NXYxLjJINi44NEw1LjggMTYuMnYuMmgzLjg2di02LjI0SDguMnYuNDRhMS42IDEuNiAwIDAgMC0xLjI0LS41NW0tNC44LjEtLjcuOHYtLjc4SDB2NC4xNWgxLjQ2di0yLjhoMS41djIuOGgxLjQ2di0yLjZjMC0uNTQtLjEtLjgxLS4zLTEuMDVhMS40IDEuNCAwIDAgMC0uOTItLjUxem04LjEuMDF2NC4xNWgxLjQ4di0yLjc4aDEuMDZsMS4xNy0xLjMxdi0uMDZoLTEuNmwtLjY0Ljcydi0uNzJ6bS0yLjk0IDEuMTJjLjUgMCAuOTYuNDQuOTUuOTRhLjk2Ljk2IDAgMCAxLS45NS45NS45NC45NCAwIDAgMS0uOTQtLjk0YzAtLjUzLjQ0LS45NS45NC0uOTVtOC43IDBjLjUzIDAgLjk0LjQzLjk1Ljk1LS4wMy41NC0uNDIuOTUtLjk1Ljk1cy0uOTMtLjQyLS45NS0uOTVhLjk2Ljk2IDAgMCAxIC45NS0uOTUiLz48L3N2Zz4K\") center / contain no-repeat";

export type NgrokLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ngrok, brand colour #1F1E37. */
export function NgrokLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ngrok", style, ...props }: NgrokLogoProps) {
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

export default NgrokLogo;
