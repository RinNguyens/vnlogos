// DreamHost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHBhdGggZmlsbD0iIzFmMzI0NCIgZD0iTTI1Mi42OSAxODkuNzkyYy0yMC43NDMgMTEuNTczLTQ0LjgyMyAxNy45OTgtNzAuNDIzIDE3LjQ3NC03NS40NjEtMS41MTktMTM1LjQxOS02Mi42NzgtMTMzLjk0LTEzNi41NjcuNTMtMjUuMDk0IDguMDMyLTQ4LjM4NCAyMC43MTgtNjguMTk2QzI4LjY0MyAyNS4wNiAxLjAzIDY3LjI0My4wMjcgMTE2LjA3Yy0xLjQ5MyA3My45IDU4LjUxMyAxMzUuMDUzIDEzMy45OTUgMTM2LjU3NyA0OS44MzggMS4wMTMgOTQuMDE4LTI0LjI1NCAxMTguNjY4LTYyLjg1NiIvPjxwYXRoIGZpbGw9IiMzZTk1YmUiIGQ9Ik0xODAuOTQzIDE5MS4zNzVjLjgzNi4wMTUgMS42NzcuMDMgMi41MTguMDMgMTkuNjk0IDAgMzkuMTItNC44NzcgNTYuMzkxLTE0LjA1NiAxMC4xNzgtMTcuNDQ5IDE2LjEwMy0zNy43MDEgMTYuMTAzLTU5LjM4OEMyNTUuOTU1IDUyLjgyNSAyMDMuMjkzIDAgMTM4LjMxNiAwYy0yMC40ODUgMC0zOS43MzkgNS4yNzItNTYuNTA1IDE0LjUwNmExMTQuNTYgMTE0LjU2IDAgMCAwLTE3LjIzNiA1OC4wNTNjLTEuMjg1IDY0LjE4IDUwLjkxMiAxMTcuNDk1IDExNi4zNjggMTE4LjgxNiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTI1Mi42OSAxODkuNzkyYy0yMC43NDMgMTEuNTczLTQ0LjgyMyAxNy45OTgtNzAuNDIzIDE3LjQ3NC03NS40NjEtMS41MTktMTM1LjQxOS02Mi42NzgtMTMzLjk0LTEzNi41NjcuNTMtMjUuMDk0IDguMDMyLTQ4LjM4NCAyMC43MTgtNjguMTk2QzI4LjY0MyAyNS4wNiAxLjAzIDY3LjI0My4wMjcgMTE2LjA3Yy0xLjQ5MyA3My45IDU4LjUxMyAxMzUuMDUzIDEzMy45OTUgMTM2LjU3NyA0OS44MzggMS4wMTMgOTQuMDE4LTI0LjI1NCAxMTguNjY4LTYyLjg1NiIvPjxwYXRoIGZpbGw9IiMzZTk1YmUiIGQ9Ik0xODAuOTQzIDE5MS4zNzVjLjgzNi4wMTUgMS42NzcuMDMgMi41MTguMDMgMTkuNjk0IDAgMzkuMTItNC44NzcgNTYuMzkxLTE0LjA1NiAxMC4xNzgtMTcuNDQ5IDE2LjEwMy0zNy43MDEgMTYuMTAzLTU5LjM4OEMyNTUuOTU1IDUyLjgyNSAyMDMuMjkzIDAgMTM4LjMxNiAwYy0yMC40ODUgMC0zOS43MzkgNS4yNzItNTYuNTA1IDE0LjUwNmExMTQuNTYgMTE0LjU2IDAgMCAwLTE3LjIzNiA1OC4wNTNjLTEuMjg1IDY0LjE4IDUwLjkxMiAxMTcuNDk1IDExNi4zNjggMTE4LjgxNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUzIj48ZGVmcz48bWFzayBpZD0iZHJlYW1ob3N0LW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1MyI+PGcgZmlsbD0iIzAwMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1Mi42OSAxODkuNzkyYy0yMC43NDMgMTEuNTczLTQ0LjgyMyAxNy45OTgtNzAuNDIzIDE3LjQ3NC03NS40NjEtMS41MTktMTM1LjQxOS02Mi42NzgtMTMzLjk0LTEzNi41NjcuNTMtMjUuMDk0IDguMDMyLTQ4LjM4NCAyMC43MTgtNjguMTk2QzI4LjY0MyAyNS4wNiAxLjAzIDY3LjI0My4wMjcgMTE2LjA3Yy0xLjQ5MyA3My45IDU4LjUxMyAxMzUuMDUzIDEzMy45OTUgMTM2LjU3NyA0OS44MzggMS4wMTMgOTQuMDE4LTI0LjI1NCAxMTguNjY4LTYyLjg1NiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0xODAuOTQzIDE5MS4zNzVjLjgzNi4wMTUgMS42NzcuMDMgMi41MTguMDMgMTkuNjk0IDAgMzkuMTItNC44NzcgNTYuMzkxLTE0LjA1NiAxMC4xNzgtMTcuNDQ5IDE2LjEwMy0zNy43MDEgMTYuMTAzLTU5LjM4OEMyNTUuOTU1IDUyLjgyNSAyMDMuMjkzIDAgMTM4LjMxNiAwYy0yMC40ODUgMC0zOS43MzkgNS4yNzItNTYuNTA1IDE0LjUwNmExMTQuNTYgMTE0LjU2IDAgMCAwLTE3LjIzNiA1OC4wNTNjLTEuMjg1IDY0LjE4IDUwLjkxMiAxMTcuNDk1IDExNi4zNjggMTE4LjgxNiIvPjwvZz48L21hc2s+PC9kZWZzPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjUzIiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjZHJlYW1ob3N0LW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DreamhostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DreamHost, brand colour #1F3244. */
export function DreamhostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DreamHost", style, ...props }: DreamhostLogoProps) {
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

export default DreamhostLogo;
