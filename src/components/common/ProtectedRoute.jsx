import { Navigate } from "react-router-dom";
import { Layout } from "antd";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import Loader from "./Loader";

const { Content } = Layout;

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout className="min-h-screen">
      <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <Header />
        <Content className="m-6 p-6 bg-gray-50 dark:bg-slate-900 rounded-lg min-h-[calc(100vh-180px)]">
          {children}
        </Content>
        <Footer />
      </Layout>
    </Layout>
  );
}

export default ProtectedRoute;
