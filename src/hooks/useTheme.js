import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from "../store/slices/themeSlice";

export const useTheme = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const toggle = () => dispatch(toggleTheme());
  const set = (mode) => dispatch(setTheme(mode));

  return {
    theme,
    isDark: theme === "dark",
    toggle,
    set,
  };
};
