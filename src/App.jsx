import { useContext } from "react";
import "./App.css";
import "./components/userInfo/BtnActions/btnActions.css";
import Form from "./components/form/Form";
import Tabs from "./components/form/tabs/Tabs";
import UserInfo from "./components/userInfo/UserInfo";
import { MyContextApi } from "./context/contextApi";
import DeleteModal from "./common/modals/DeleteModal";
import BtnActions from "./components/userInfo/BtnActions";
import EditModal from "./common/modals/EditModal";

function App() {
  const { showDeleteModal, isUserLogin, userInfo, showEditModal } =
    useContext(MyContextApi);

  return (
    <>
      <div className="container">
        {/* <!-- ? user info --> */}
        <UserInfo />

        {isUserLogin && userInfo && <BtnActions />}

        {/* <!-- ? tabs - forms --> */}
        {isUserLogin !== true && (
          <div className="card">
            {/* <!-- ? tabs --> */}
            <Tabs />

            {/* <!-- ? forms --> */}
            <Form />
          </div>
        )}
      </div>
      {showDeleteModal && <DeleteModal />}
      {showEditModal && <EditModal />}
    </>
  );
}

export default App;
