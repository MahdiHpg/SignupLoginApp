import React, { useContext, useState } from "react";
import "./form.css";
import MyInput from "../../common/MyInput";
import { MyContextApi } from "../../context/contextApi.jsx";
import { toastError, toastSuccess } from "../../common/toasts.js";

const Form = ({ fromModal = false }) => {
  const { isLoginForm, setCookie, editUser, userInfo, setShowEditModal } =
    useContext(MyContextApi);

  const [eyeState, setEyeState] = useState(false);
  const [username, setUserName] = useState(fromModal ? userInfo.username : "");
  const [userPassword, setUserPassword] = useState(
    fromModal ? userInfo.userPassword : ""
  );
  const [userRePassword, setUserRePassword] = useState(
    fromModal ? userInfo.userPassword : ""
  );
  const [submitBtn, setSubmitBtn] = useState(false);

  let hasValueLogin = [username, userPassword].every(Boolean);
  let hasValueSignup = [username, userPassword, userRePassword].every(Boolean);
  //   console.log(hasValue);

  // ? handle form
  const submitHandler = (e) => {
    e.preventDefault();

    if (fromModal) {
      if (hasValueSignup && userPassword === userRePassword) {
        let editedUser = {
          username,
          userPassword,
        };
        //   console.log(editedUser, userRePassword);

        // ? signup new user
        editUser(editedUser);

        //
      } else if (userPassword !== userRePassword) {
        // alert("رمزعبور با تکرار آن یکی نیس!");
        toastError("رمزعبور با تکرار آن یکی نیس!");
      }
    } else {
      if (isLoginForm) {
        // console.log("form login: ", isLoginForm);
        // console.log("canSubmit is: ", canSubmitLogin);
        if (hasValueLogin) {
          let userLoginInfo = {
            username,
            userPassword,
          };
          // console.log(userLoginInfo);

          //   ? send info
          loginUser(userLoginInfo);
        }
      } else {
        // ? signup form
        // console.log("form login: ", isLoginForm);
        // console.log("canSubmit is: ", canSubmitSignup);
        if (hasValueSignup && userPassword === userRePassword) {
          let newUser = {
            username,
            userPassword,
          };
          //   console.log(newUser, userRePassword);

          // ? signup new user
          signupNewUser(newUser);

          //
        } else if (userPassword !== userRePassword) {
          // alert("رمزعبور با تکرار آن یکی نیس!");
          toastError("رمزعبور با تکرار آن یکی نیس!");
        }
      }
    }
  };

  // ?signup method
  let signupNewUser = async (newUserObj) => {
    await fetch(
      "https://signup-login-8135a-default-rtdb.firebaseio.com/users.json",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(newUserObj),
      }
    )
      .then((res) => {
        if (res.status === 200) {
          // alert("ثبت نام شما با موفقیت انجام شد!");
          toastSuccess("ثبت نام شما با موفقیت انجام شد!");
        }
      })
      .catch((err) => {
        toastError("ارور در ثبت کاربر جدید: ", err);
        console.log("ارور در ثبت کاربر جدید: ", err);
      })
      .finally(() =>
        // ? disable submit btn for 5s
        setSubmitBtn(true)
      );
    setTimeout(() => {
      setSubmitBtn(false);
    }, 5000);
  };
  // ? login method
  let loginUser = async (userInfoObj) => {
    await fetch(
      "https://signup-login-8135a-default-rtdb.firebaseio.com/users.json",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      }
    )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        //   console.log(Object.entries(data));
        let dataArry = Object.entries(data);
        // console.log(dataArry);

        let findUser = dataArry.find(([userID, userDetails]) => {
          return (
            userDetails.username === userInfoObj.username &&
            userDetails.userPassword === userInfoObj.userPassword
          );
        });
        if (findUser) {
          // alert("تبریک!! شما با موفقیت لاگین شدین✌️");
          toastSuccess("تبریک!! شما با موفقیت لاگین شدین✌️");
          // console.log(findUser);
          // console.log({
          //   id: findUser[0],
          //   username: findUser[1].username,
          //   userPassword: findUser[1].userPassword,
          // });

          // set and get cookie
          setCookie({
            id: findUser[0],
            username: findUser[1].username,
            userPassword: findUser[1].userPassword,
          });
        } else {
          // alert("❌نام کاربری یا رمزعبور اشتباه است❌");
          toastError("❌نام کاربری یا رمزعبور اشتباه است❌");
        }
      })
      .catch((err) => {
        toastError("ارور در ثبت کاربر جدید: ", err);
        console.log("ارور در ثبت کاربر جدید: ", err);
      })
      .finally(() =>
        // ? disable submit btn for 5s
        setSubmitBtn(true)
      );

    setTimeout(() => {
      setSubmitBtn(false);
    }, 5000);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
  };

  return (
    <form
      action=""
      onSubmit={submitHandler}
      className="loginForm"
      style={{ position: "relative" }}
    >
      {/* ? user username */}
      <MyInput
        idInput={"usernameInput"}
        customClassInput={"usernameInput"}
        typeInput={"text"}
        placeholderInput={"نام کاربری"}
        value={username}
        onChange={(e) => setUserName(e.target.value)}
      />
      {/* ? password */}
      <div className="passwordStyles">
        <MyInput
          idInput={"passwordInput"}
          customClassInput={"passwordInput"}
          typeInput={"password"}
          placeholderInput={"رمزعبور"}
          hasIcon
          eyeState={eyeState}
          setEyeState={setEyeState}
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
        />
      </div>
      {/* <!-- ? signup repeat password --> */}
      {fromModal ? (
        <div className="rePasswordStyles">
          <MyInput
            idInput={"repeatPasswordInput"}
            customClassInput={"repeatPasswordInput"}
            typeInput={"password"}
            placeholderInput={"تکرار رمزعبور"}
            hasIcon
            eyeState={eyeState}
            setEyeState={setEyeState}
            value={userRePassword}
            onChange={(e) => setUserRePassword(e.target.value)}
          />
        </div>
      ) : (
        !isLoginForm && (
          <div className="rePasswordStyles">
            <MyInput
              idInput={"repeatPasswordInput"}
              customClassInput={"repeatPasswordInput"}
              typeInput={"password"}
              placeholderInput={"تکرار رمزعبور"}
              hasIcon
              eyeState={eyeState}
              setEyeState={setEyeState}
              value={userRePassword}
              onChange={(e) => setUserRePassword(e.target.value)}
            />
          </div>
        )
      )}
      {/* ? btn submit */}
      <div className="formActions">
        <MyInput
          customClassInput={"submitBtn loginSubmitBtn"}
          typeInput={"submit"}
          value={
            fromModal
              ? "ویرایش"
              : isLoginForm === true
              ? "واردم کن!"
              : "عضوم کن"
          }
          style={{ backgroundColor: isLoginForm === false && "#c79b2a" }}
          disabled={submitBtn}
        />
        {fromModal && (
          <button className="cancelEditBtn" onClick={closeEditModal}>
            لغو
          </button>
        )}
      </div>
    </form>
  );
};

export default Form;
