import React from "react";

const LogoutBtn = ({ logoutHandle }) => {
  return (
    <button className="logoutBtn" onClick={logoutHandle}>
      خارج شدن
    </button>
  );
};

export default LogoutBtn;
