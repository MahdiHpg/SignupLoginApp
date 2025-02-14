import React from "react";

const DeleteBtn = ({ showDeleteModal }) => {
  return (
    <button className="openDeleteModalBtn" onClick={showDeleteModal}>
      حذف اکانت
    </button>
  );
};

export default DeleteBtn;
