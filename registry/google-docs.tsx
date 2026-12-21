// Google Docs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIERvY3M8L3RpdGxlPjxtYXNrIGlkPSJnb29nbGUtZG9jcy1hIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjE3NiIgeD0iMzIiIHk9IjgiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMzAuMyAxODRINjEuNmMtOSAwLTEzLjQgMC0xNy0xLjRhMjAgMjAgMCAwIDEtMTEuMi0xMS4yYy0xLjQtMy42LTEuNC04LTEuNC0xN1YzNy42YzAtOSAwLTEzLjQgMS40LTE3QTIwIDIwIDAgMCAxIDQ0LjYgOS40YzMuNi0xLjQgOC0xLjQgMTctMS40SDEwMGw1NC44IDU0LjhjMS43IDEuNyAyLjUgMi41IDMuMSAzLjRhMTIgMTIgMCAwIDEgMS45IDQuNWMuMiAxLjEuMiAyLjMuMiA0Ljd2NzljMCA5IDAgMTMuNC0xLjUgMTdhMjAgMjAgMCAwIDEtMTEuMiAxMS4yYy0zLjUgMS40LTggMS40LTE3IDEuNCIvPjwvbWFzaz48ZyBtYXNrPSJ1cmwoI2dvb2dsZS1kb2NzLWEpIj48cGF0aCBmaWxsPSIjMzE4NmZmIiBkPSJNMTYwIDE4NEgzMlY4aDY4bDYwIDYweiIvPjxnIGZpbHRlcj0idXJsKCNnb29nbGUtZG9jcy1iKSI+PHBhdGggZmlsbD0idXJsKCNnb29nbGUtZG9jcy1jKSIgZD0iTTQzIDE5MmgxMDZWMjBINDN6Ii8+PC9nPjwvZz48cGF0aCBmaWxsPSIjNzZiYmZmIiBkPSJNMTU1IDYzYTE1IDE1IDAgMCAwLTktM2gtMzMuMmMtNyAwLTEyLjgtNS43LTEyLjgtMTIuOFY4eiIvPjxyZWN0IHdpZHRoPSI2NCIgaGVpZ2h0PSIxMiIgeD0iNjQiIHk9IjExNCIgZmlsbD0iI2ZmZiIgcng9IjYiLz48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iMTIiIHg9IjY0IiB5PSIxNDMiIGZpbGw9IiNmZmYiIHJ4PSI2Ii8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtZG9jcy1jIiB4MT0iOTYiIHgyPSI1NC42IiB5MT0iNTkuMyIgeTI9IjE3MS4zIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMyIgc3RvcC1jb2xvcj0iIzMxODZmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E5YThmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iZ29vZ2xlLWRvY3MtYiIgd2lkdGg9IjEzMCIgaGVpZ2h0PSIxOTYiIHg9IjMxIiB5PSI4IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVCbGVuZCBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJCYWNrZ3JvdW5kSW1hZ2VGaXgiIHJlc3VsdD0ic2hhcGUiLz48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJlZmZlY3QxX2ZvcmVncm91bmRCbHVyXzM3MjQyXzg3NjIiIHN0ZERldmlhdGlvbj0iNiIvPjwvZmlsdGVyPjwvZGVmcz48L3N2Zz4K";

export type GoogleDocsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Docs, brand colour #3186FF. */
export function GoogleDocsLogo({ size = 48, alt = "Google Docs", style, ...props }: GoogleDocsLogoProps) {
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

export default GoogleDocsLogo;
