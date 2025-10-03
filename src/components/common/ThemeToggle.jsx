import { Button } from "antd";
import { BulbOutlined, BulbFilled } from "@ant-design/icons";
import { useTheme } from "../../hooks/useTheme";

function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <Button
      type="text"
      icon={
        isDark ? (
          <BulbFilled className="text-yellow-400 text-xl" />
        ) : (
          <BulbOutlined className="text-xl" />
        )
      }
      onClick={toggle}
      className="hover:bg-gray-100 dark:hover:bg-slate-700"
    />
  );
}

export default ThemeToggle;
