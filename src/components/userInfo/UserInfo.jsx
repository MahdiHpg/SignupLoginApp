import React, { useContext } from "react";
import "./userInfo.css";
import { MyContextApi } from "../../context/contextApi";
import BtnActions from "./BtnActions";

const UserInfo = () => {
  const { isUserLogin, userInfo } = useContext(MyContextApi);

  return (
    <div className="userInfo">
      <h1
        className="welcomeMessage"
        style={{ margin: isUserLogin === false && "0 auto" }}
      >
        {isUserLogin === false
          ? "لطفا لاگین/ثبت‌نام کنید!"
          : `سلام کاربر ${userInfo.username} خوش آمدید`}
      </h1>
    </div>
  );
};

export default UserInfo;
