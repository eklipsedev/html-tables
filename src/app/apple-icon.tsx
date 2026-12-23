import { APPLE_ICON_SIZE, createAppIcon } from "@/lib/og-image";

export const size = { width: APPLE_ICON_SIZE, height: APPLE_ICON_SIZE };
export const contentType = "image/png";

export default function AppleIcon() {
  return createAppIcon(APPLE_ICON_SIZE);
}
