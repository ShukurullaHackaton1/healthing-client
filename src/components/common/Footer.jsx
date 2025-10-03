import { Layout } from "antd";

const { Footer: AntFooter } = Layout;

function Footer() {
  return (
    <AntFooter className="text-center bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700">
      <div className="text-gray-600 dark:text-gray-400">
        AiHealthing Platform © {new Date().getFullYear()} | O'zbekiston
        Respublikasi Sog'liqni Saqlash Vazirligi
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-500 mt-2">
        Buyruq №97 (27.03.2024) asosida ishlab chiqilgan
      </div>
    </AntFooter>
  );
}

export default Footer;
