import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

function Loader({
  size = "large",
  tip = "Yuklanmoqda...",
  fullScreen = false,
}) {
  const content = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <Spin
        indicator={
          <LoadingOutlined
            style={{ fontSize: size === "large" ? 48 : 24 }}
            spin
          />
        }
      />
      {tip && <div className="text-gray-600 dark:text-gray-400">{tip}</div>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-slate-900 z-50">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">{content}</div>
  );
}

export default Loader;
