import { createContext, useEffect, useState } from "react";
import { toastError, toastSuccess, toastWarning } from "../common/toasts";

export const MyContextApi = createContext();

const ContextApi = ({ children }) => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [isUserLogin, setIsUserLogin] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  // console.log(userInfo);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  let $ = document;
  let cookieName = "userLoginInfo";

  //   ? run on creating DOM
  useEffect(() => {
    getCookie(cookieName);
  }, []);
  useEffect(() => {
    getCookie(cookieName);
  }, [isUserLogin]);

  //   ? cookies handle
  let setCookie = (userInfoObj) => {
    // console.log(userInfoObj);

    let now = new Date();
    now.setTime(now.getTime() + 10 * 24 * 60 * 60 * 1000);

    const userInfoStr = encodeURIComponent(JSON.stringify(userInfoObj));
    // console.log(JSON.stringify(userInfoObj));

    // تنظیم کوکی
    document.cookie = `${cookieName}=${userInfoStr}; path=/; expires=${now.toUTCString()}; Secure`;
    toastSuccess("کوکی جدید تنظیم شد!");

    getCookie(cookieName, setUserInfo, false);

    console.log(userInfoObj);
    console.log("کوکی تنظیم شد:", $.cookie);
  };
  let getCookie = (name) => {
    if ($.cookie.length > 0) {
      let cookiesArr = $.cookie.split("; ");
      for (let cookie of cookiesArr) {
        let [key, value] = cookie.split("=");
        //   console.log([key, value]);
        if (key === name) {
          // toastSuccess("کوکی مربوطه یافت شد!");
          setUserInfo(JSON.parse(decodeURIComponent(value)));
          setIsUserLogin(true);
          // console.log(userInfo);

          return JSON.parse(decodeURIComponent(value));
        }
      }
    }
  };
  const clearCookies = () => {
    $.cookie = "userLoginInfo=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    // console.log("کوکی حذف شد:", $.cookie);
    toastWarning("کوکی مربوطه حذف شد");
  };

  //   ? Delete user Account
  let deleteUserAccount = async () => {
    await fetch(
      `https://signup-login-8135a-default-rtdb.firebaseio.com/users/${userInfo.id}.json`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "DELETE",
      }
    )
      .then((res) => {
        if (res.status === 200) {
          // alert("اکانت شما با موفقیت حذف شد!");
          toastWarning("اکانت شما با موفقیت حذف شد!");
          setShowDeleteModal(false);
          clearCookies();
          setUserInfo([]);
          setIsUserLogin(false);

          //   welcomeMessage("اکانت شما حذف شد، لطفا ثبت‌نام کنید!");
        } else {
          // alert("مشکلی بوجود آمد، به کنسول مراجعه کن!");
          toastError("مشکلی بوجود آمد : res.status :", res.status);
        }
      })
      .catch((err) => console.log("error in post new user: ", err));
  };
  // ? edit method
  let editUser = async (userInfoObj) => {
    await fetch(
      `https://signup-login-8135a-default-rtdb.firebaseio.com/users/${userInfo.id}.json`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "PUT",
        body: JSON.stringify(userInfoObj),
      }
    )
      .then((res) => {
        if (res.status === 200) {
          // alert("اطلاعات با موفقیت ویرایش شد!");
          toastSuccess("اطلاعات با موفقیت ویرایش شد!");
          setShowEditModal(false);
          clearCookies();
          setUserInfo([]);
          setIsUserLogin(false);

          // welcomeMessage("لطفا دوباره لاگین کنید!!");
        } else {
          // alert("مشکلی بوجود آمد، به کنسول مراجعه کن!");
          toastError("مشکلی بوجود آمد : res.status :", res.status);
        }
      })
      .catch((err) => console.log("error in post new user: ", err));
  };

  return (
    <MyContextApi.Provider
      value={{
        isLoginForm,
        setIsLoginForm,
        isUserLogin,
        setIsUserLogin,
        userInfo,
        setUserInfo,
        setCookie,
        getCookie,
        clearCookies,
        showDeleteModal,
        setShowDeleteModal,
        deleteUserAccount,
        showEditModal,
        setShowEditModal,
        editUser,
      }}
    >
      {children}
    </MyContextApi.Provider>
  );
};

export default ContextApi;
