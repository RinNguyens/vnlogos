// FastLane logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZhc3RsYW5lLWEiIHgxPSIxMTEiIHkxPSI0MDEiIHgyPSI0MDYiIHkyPSIxMDYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM1RjAwRkYiLz48c3RvcCBvZmZzZXQ9IjAuMiIgc3RvcC1jb2xvcj0iIzY4MjFGRCIvPjxzdG9wIG9mZnNldD0iMC43NiIgc3RvcC1jb2xvcj0iIzdFNjBGOSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzgzNkRGQSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiByeD0iMTEyIiBmaWxsPSIjMTgxODE4Ii8+PHBhdGggZmlsbD0idXJsKCNmYXN0bGFuZS1hKSIgZD0iTTE0MS44IDQyNi4wQTIwNC44IDIwNC44IDAgMSAwIDUxLjUgMjY3LjlMMTQxLjggMzIxLjZaTTI1NiAxMjMuNEwzNzAuMiAxOTBMMzcwLjIgMzIyLjZMMjU2IDM4OC42TDI1NiAyNTZMMTQxLjggMTg5LjZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=";

export type FastlaneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** FastLane, brand colour #6821FD. */
export function FastlaneLogo({ size = 48, alt = "FastLane", style, ...props }: FastlaneLogoProps) {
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

export default FastlaneLogo;
