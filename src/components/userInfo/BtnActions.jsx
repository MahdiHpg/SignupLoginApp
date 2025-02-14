import React, { useContext } from "react";
import LogoutBtn from "./btnActions/LogoutBtn";
import { MyContextApi } from "../../context/contextApi";
import DeleteBtn from "./btnActions/DeleteBtn";
import EditBtn from "./btnActions/EditBtn";

const BtnActions = () => {
  const { clearCookies, setIsUserLogin, setShowDeleteModal, setShowEditModal } =
    useContext(MyContextApi);

  // ? user logout with clear cookies
  const logoutHandle = () => {
    clearCookies();

    setIsUserLogin(false);
  };

  //   ? modals handle
  let showDeleteModal = () => {
    setShowDeleteModal(true);
  };
  const showEditModal = () => {
    setShowEditModal(true);
  };

  return (
    <div className="actionBtns">
      {/* delete user account's btn */}
      <DeleteBtn showDeleteModal={showDeleteModal} />

      {/* Edit user account info's btn */}
      <EditBtn showEditModal={showEditModal} />

      {/* Logout btn */}
      <LogoutBtn logoutHandle={logoutHandle} />
    </div>
  );
};

export default BtnActions;
