import { useLocation } from "react-router-dom";

export function useSettingsEmbedded(): boolean {
  const { pathname } = useLocation();
  return pathname.startsWith("/settings");
}
