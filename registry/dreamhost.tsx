// DreamHost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHBhdGggZmlsbD0iIzFmMzI0NCIgZD0iTTI1Mi42OSAxODkuOGExMzguMyAxMzguMyAwIDAgMS03MC40MiAxNy40N0MxMDYuOCAyMDUuNzUgNDYuODUgMTQ0LjU5IDQ4LjMzIDcwLjdBMTMxIDEzMSAwIDAgMSA2OS4wNSAyLjVDMjguNjUgMjUuMDYgMS4wMyA2Ny4yNC4wMyAxMTYuMDdjLTEuNSA3My45IDU4LjUxIDEzNS4wNSAxMzQgMTM2LjU4IDQ5LjgzIDEuMDEgOTQuMDEtMjQuMjYgMTE4LjY2LTYyLjg2Ii8+PHBhdGggZmlsbD0iIzNlOTViZSIgZD0ibTE4MC45NCAxOTEuMzggMi41Mi4wM2MxOS43IDAgMzkuMTItNC44OCA1Ni40LTE0LjA2YTExNy41IDExNy41IDAgMCAwIDE2LjEtNTkuMzlDMjU1Ljk2IDUyLjgzIDIwMy4yOSAwIDEzOC4zMiAwYy0yMC40OSAwLTM5Ljc0IDUuMjctNTYuNSAxNC41YTExNC42IDExNC42IDAgMCAwLTE3LjI0IDU4LjA2Yy0xLjI5IDY0LjE4IDUwLjkgMTE3LjUgMTE2LjM2IDExOC44MiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1Mi42OSAxODkuOGExMzguMyAxMzguMyAwIDAgMS03MC40MiAxNy40N0MxMDYuOCAyMDUuNzUgNDYuODUgMTQ0LjU5IDQ4LjMzIDcwLjdBMTMxIDEzMSAwIDAgMSA2OS4wNSAyLjVDMjguNjUgMjUuMDYgMS4wMyA2Ny4yNC4wMyAxMTYuMDdjLTEuNSA3My45IDU4LjUxIDEzNS4wNSAxMzQgMTM2LjU4IDQ5LjgzIDEuMDEgOTQuMDEtMjQuMjYgMTE4LjY2LTYyLjg2Ii8+PHBhdGggZmlsbD0iIzNlOTViZSIgZD0ibTE4MC45NCAxOTEuMzggMi41Mi4wM2MxOS43IDAgMzkuMTItNC44OCA1Ni40LTE0LjA2YTExNy41IDExNy41IDAgMCAwIDE2LjEtNTkuMzlDMjU1Ljk2IDUyLjgzIDIwMy4yOSAwIDEzOC4zMiAwYy0yMC40OSAwLTM5Ljc0IDUuMjctNTYuNSAxNC41YTExNC42IDExNC42IDAgMCAwLTE3LjI0IDU4LjA2Yy0xLjI5IDY0LjE4IDUwLjkgMTE3LjUgMTE2LjM2IDExOC44MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUzIj48ZGVmcz48bWFzayBpZD0iZHJlYW1ob3N0LW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1MyIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1Mi43IDE4OS44YTEzOCAxMzggMCAwIDEtNzAuNCAxNy41Yy03NS41LTEuNi0xMzUuNS02Mi43LTEzNC0xMzYuNi42LTI1LjEgOC00OC40IDIwLjctNjguMkExMzMgMTMzIDAgMCAwIDAgMTE2LjFDLTEuNSAxOTAgNTguNSAyNTEgMTM0IDI1Mi42YzQ5LjkgMSA5NC0yNC4yIDExOC43LTYyLjgiLz48cGF0aCBkPSJNMTgxIDE5MS40aDIuNWMxOS43IDAgMzktNC45IDU2LjQtMTRhMTE3LjggMTE3LjggMCAwIDAtMTU4LTE2Mi44IDExNSAxMTUgMCAwIDAtMTcuMyA1OCAxMTggMTE4IDAgMCAwIDExNi4zIDExOC44Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1M0gweiIgbWFzaz0idXJsKCNkcmVhbWhvc3QtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
