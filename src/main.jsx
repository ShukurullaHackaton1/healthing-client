import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import uzUZ from "antd/locale/uz_UZ";
import store from "./store/store";
import App from "./App";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <ConfigProvider
        locale={uzUZ}
        theme={{
          token: {
            colorPrimary: "#0ea5e9",
            borderRadius: 8,
            fontSize: 16,
          },
        }}
      >
        <App />
      </ConfigProvider>
    </Provider>
  </React.StrictMode>
);
