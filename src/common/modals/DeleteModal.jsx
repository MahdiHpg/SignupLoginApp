import React, { useContext } from "react";
import "./modal.css";
import { MyContextApi } from "../../context/contextApi";

const DeleteModal = () => {
  const { setShowDeleteModal, deleteUserAccount } = useContext(MyContextApi);

  // ? close modal delete
  let closeModalHandle = () => {
    setShowDeleteModal(false);
  };

  return (
    <div className="modal-container">
      <div className="modal">
        <div className="modal-header">
          <h2>حذف اطلاعات</h2>
          <hr />
        </div>
        <div className="modal-body">
          <h1>مطمئنی میخوای اکانتتو حذف کنی؟!</h1>
        </div>
        <div className="modal-footer">
          <button className="deleteModalBtn" onClick={deleteUserAccount}>
            آرههه باو😒
          </button>
          <button className="cancelDeleteBtn" onClick={closeModalHandle}>
            نههه پشیمون شدم😂
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
