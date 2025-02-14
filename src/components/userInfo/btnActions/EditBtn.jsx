import React from "react";

const EditBtn = ({ showEditModal }) => {
  return (
    <button className="openEditModalBtn" onClick={showEditModal}>
      ویرایش
    </button>
  );
};

export default EditBtn;
