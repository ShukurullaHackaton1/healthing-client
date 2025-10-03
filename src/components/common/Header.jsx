import { Layout, Button, Avatar, Dropdown, Badge, Space } from "antd";
import {
  UserOutlined,
  BellOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import { useAuth } from "../../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";
import { getInitials } from "../../utils/helpers";

const { Header: AntHeader } = Layout;

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const menuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Profil",
      onClick: () => navigate("/profile"),
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Sozlamalar",
      onClick: () => navigate("/profile"),
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Chiqish",
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <AntHeader className="bg-white dark:bg-slate-800 shadow-sm px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <div
          className="text-2xl font-bold text-primary-600 dark:text-primary-400 cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          AiHealthing
        </div>
      </div>

      <Space size="large">
        <ThemeToggle />

        <Badge count={3} offset={[-5, 5]}>
          <Button
            type="text"
            icon={<BellOutlined className="text-xl" />}
            onClick={() => navigate("/reminders")}
            className="hover:bg-gray-100 dark:hover:bg-slate-700"
          />
        </Badge>

        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 rounded-lg transition-colors">
            <Avatar className="bg-primary-500">
              {getInitials(user?.firstName, user?.lastName)}
            </Avatar>
            <div className="hidden md:block">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {user?.firstName} {user?.lastName}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Level {user?.gamification?.level || 1}
              </div>
            </div>
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  );
}

export default Header;
