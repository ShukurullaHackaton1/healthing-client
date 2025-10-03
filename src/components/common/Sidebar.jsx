import { Layout, Menu } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import {
  DashboardOutlined,
  HeartOutlined,
  ExperimentOutlined,
  BellOutlined,
  TeamOutlined,
  BookOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../hooks/useAuth";

const { Sider } = Layout;

function Sidebar({ collapsed, onCollapse }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { hasDiabetes } = useAuth();

  const menuItems = [
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "Bosh sahifa",
    },
    {
      key: "/screening",
      icon: <HeartOutlined />,
      label: "Skrining",
    },
    hasDiabetes && {
      key: "/diabetes",
      icon: <ExperimentOutlined />,
      label: "Diabet kundaligi",
    },
    {
      key: "/reminders",
      icon: <BellOutlined />,
      label: "Eslatmalar",
    },
    {
      key: "/family",
      icon: <TeamOutlined />,
      label: "Oilam",
    },
    {
      key: "/education",
      icon: <BookOutlined />,
      label: "Ta'lim",
    },
    {
      key: "/reports",
      icon: <FileTextOutlined />,
      label: "Hisobotlar",
    },
  ].filter(Boolean);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      className="bg-white dark:bg-slate-800 shadow-lg"
      breakpoint="lg"
      collapsedWidth={80}
    >
      <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <div className="text-xl font-bold text-primary-600 dark:text-primary-400">
            AiHealth
          </div>
        )}
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        className="border-r-0 mt-4"
      />
    </Sider>
  );
}

export default Sidebar;
