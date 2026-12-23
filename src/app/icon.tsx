import { createAppIcon, ICON_SIZE } from "@/lib/og-image";

export const size = { width: ICON_SIZE, height: ICON_SIZE };
export const contentType = "image/png";

export default function Icon() {
  return createAppIcon(ICON_SIZE);
}
