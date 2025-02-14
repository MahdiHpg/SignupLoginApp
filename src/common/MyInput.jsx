import React from "react";
import eyeOff from "../../public/images/eye-off.svg";
import eyeOn from "../../public/images/eye-on.svg";

const MyInput = ({
  idInput,
  customClassInput,
  typeInput,
  placeholderInput,
  setEyeState,
  eyeState = false,
  hasIcon = false,
  ...param
}) => {
  return (
    <>
      {typeInput === "password" ? (
        <input
          id={idInput}
          className={customClassInput}
          type={eyeState === true ? "text" : "password"}
          placeholder={placeholderInput}
          {...param}
        />
      ) : (
        <input
          id={idInput}
          className={customClassInput}
          type={typeInput}
          placeholder={placeholderInput}
          {...param}
        />
      )}

      {hasIcon === true && (
        <img
          className="eyeStyle"
          src={eyeState === true ? eyeOn : eyeOff}
          alt={eyeState === true ? "eye-on" : "eye off"}
          onClick={() => setEyeState((prevState) => !prevState)}
        />
      )}
    </>
  );
};

export default MyInput;
