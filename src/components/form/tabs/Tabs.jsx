import React, { useContext } from "react";
import "./tabs.css";
import { MyContextApi } from "../../../context/contextApi";

const Tabs = () => {
  const { setIsLoginForm } = useContext(MyContextApi);

  return (
    <div className="login-signup-btns">
      <button className="loginTab" onClick={() => setIsLoginForm(true)}>
        لاگین
      </button>
      <button className="signupTab" onClick={() => setIsLoginForm(false)}>
        ثبت‌نام
      </button>
    </div>
  );
};

export default Tabs;
