// .NET logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPi5ORVQ8L3RpdGxlPjxwYXRoIGZpbGw9IiM1MTJiZDQiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NS42MjcgMTYzLjU1NXEtMi43MTUgMC00LjYxNS0xLjgwOS0xLjktMS44NTYtMS45MDEtNC40MDggMC0yLjU5OCAxLjktNC40NTQgMS45MDEtMS44NTYgNC42MTYtMS44NTYgMi43NiAwIDQuNjYxIDEuODU2IDEuOTQ2IDEuODU2IDEuOTQ2IDQuNDU0IDAgMi41NTEtMS45NDYgNC40MDgtMS45IDEuODEtNC42NiAxLjgxbTcyLjM2MS0xLjAyaC0xMS43NjVMNzUuMjI1IDExMy42M2EyMiAyMiAwIDAgMS0xLjk0Ni0zLjg1aC0uMjcybC4wNDcuMzA1LjA0My4zNS4wNC4zOTMuMDM4LjQzNi4wNDkuNzM2LjA0Mi44MzIuMDM1LjkzLjAyOCAxLjAyOC4wMiAxLjEyNS4wMS44MDUuMDEgMi4ydjQzLjYxNEg2Mi45NjFWOTZoMTIuNTM1bDI5Ljk1NyA0Ny43NDMuNzQgMS4xNjkuNDc3Ljc2OC40MDguNjc1LjM0LjU4My4xOS4zMzguMTYuMjk2LjEzLjI1NWguMThsLS4wMzQtLjIxLS4wNjQtLjQ1LS4wNi0uNDkzLS4wNTMtLjUzNy0uMDI0LS4yODUtLjA0Ni0uNjAyLS4wNC0uNjQ1LS4wMzUtLjY5LS4wNDItMS4xMTQtLjAzLTEuMjEyLS4wMTgtMS4zMS0uMDA2LTEuNDA3Vjk2aDEwLjM2MnptNTAuNjg1IDBoLTM2LjQyOFY5NmgzNC45OHY5LjM3M2gtMjQuMjF2MTguODM3aDIyLjMxdjkuMzI2aC0yMi4zMXYxOS42NzNoMjUuNjU4em01MS43NzItNTcuMTYySDIwMS44djU3LjE2MmgtMTAuNzd2LTU3LjE2MmgtMTguNlY5Nmg0OC4wMTR6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPi5ORVQ8L3RpdGxlPjxwYXRoIGZpbGw9IiM2NjQ0ZDkiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NS42MjcgMTYzLjU1NXEtMi43MTUgMC00LjYxNS0xLjgwOS0xLjktMS44NTYtMS45MDEtNC40MDggMC0yLjU5OCAxLjktNC40NTQgMS45MDEtMS44NTYgNC42MTYtMS44NTYgMi43NiAwIDQuNjYxIDEuODU2IDEuOTQ2IDEuODU2IDEuOTQ2IDQuNDU0IDAgMi41NTEtMS45NDYgNC40MDgtMS45IDEuODEtNC42NiAxLjgxbTcyLjM2MS0xLjAyaC0xMS43NjVMNzUuMjI1IDExMy42M2EyMiAyMiAwIDAgMS0xLjk0Ni0zLjg1aC0uMjcybC4wNDcuMzA1LjA0My4zNS4wNC4zOTMuMDM4LjQzNi4wNDkuNzM2LjA0Mi44MzIuMDM1LjkzLjAyOCAxLjAyOC4wMiAxLjEyNS4wMS44MDUuMDEgMi4ydjQzLjYxNEg2Mi45NjFWOTZoMTIuNTM1bDI5Ljk1NyA0Ny43NDMuNzQgMS4xNjkuNDc3Ljc2OC40MDguNjc1LjM0LjU4My4xOS4zMzguMTYuMjk2LjEzLjI1NWguMThsLS4wMzQtLjIxLS4wNjQtLjQ1LS4wNi0uNDkzLS4wNTMtLjUzNy0uMDI0LS4yODUtLjA0Ni0uNjAyLS4wNC0uNjQ1LS4wMzUtLjY5LS4wNDItMS4xMTQtLjAzLTEuMjEyLS4wMTgtMS4zMS0uMDA2LTEuNDA3Vjk2aDEwLjM2MnptNTAuNjg1IDBoLTM2LjQyOFY5NmgzNC45OHY5LjM3M2gtMjQuMjF2MTguODM3aDIyLjMxdjkuMzI2aC0yMi4zMXYxOS42NzNoMjUuNjU4em01MS43NzItNTcuMTYySDIwMS44djU3LjE2MmgtMTAuNzd2LTU3LjE2MmgtMTguNlY5Nmg0OC4wMTR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgOC43N2gtMi40Njh2Ny41NjVoLTEuNDI1VjguNzdoLTIuNDYyVjcuNTNIMjR6bS02Ljg1MiA3LjU2NWgtNC44MjFWNy41M2g0LjYzdjEuMjRoLTMuMjA1djIuNDk0aDIuOTUzdjEuMjM0aC0yLjk1M3YyLjYwNGgzLjM5NnptLTYuNzA4IDBIOC44ODJMNC43OCA5Ljg2M2EzIDMgMCAwIDEtLjI1OC0uNTFoLS4wMzZxLjA0OC4yODMuMDQ4IDEuMjF2NS43NzJIMy4xNTdWNy41M2gxLjY1OWwzLjk2NSA2LjMycS4yNS4zOTIuMzIzLjU0aC4wMjRxLS4wNi0uMzUtLjA2LTEuMTg1VjcuNTI5aDEuMzcyem0tOC43MDMtLjY5M2EuODY4LjgyOSAwIDAgMS0uODY5LjgyOS44NjguODI5IDAgMCAxLS44NjgtLjgzLjg2OC44MjkgMCAwIDEgLjg2OC0uODI4Ljg2OC44MjkgMCAwIDEgLjg2OS44MjkiLz48L3N2Zz4K\") center / contain no-repeat";

export type DotnetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** .NET, brand colour #512BD4. */
export function DotnetLogo({ size = 48, variant = "icon", color = "currentColor", alt = ".NET", style, ...props }: DotnetLogoProps) {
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

export default DotnetLogo;
