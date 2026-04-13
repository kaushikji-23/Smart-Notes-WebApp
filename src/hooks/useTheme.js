import { useApp } from "../context/useApp";
import { THEME } from "../utils/constants";

export function useTheme() {
  const { state } = useApp();
  return THEME[state.ui.dark ? "dark" : "light"];
}
