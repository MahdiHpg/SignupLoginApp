import React from "react";
import "./modal.css";
import Form from "../../components/form/Form";

const EditModal = () => {
  return (
    <div className="modal-container">
      <div className="modal">
        <div className="modal-header">
          <h2>ویرایش اطلاعات</h2>
          <hr />
        </div>
        <div className="modal-body">
          <Form fromModal />
        </div>
      </div>
    </div>
  );
};

export default EditModal;
