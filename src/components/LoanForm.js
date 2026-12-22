import { useState } from "react";
import Modal from "./Modal";
import InputComponents from "./InputComponents";

export default function LoanForm() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formInputs, setFormInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salary: "",
  });

  const btnIsDisabled =
    formInputs.name == "" ||
    formInputs.phoneNumber == "" ||
    formInputs.age == "";

  function handleFormSubmit() {
    setErrorMessage(null);
    const { age, phoneNumber } = formInputs;
    if (age < 18 || age > 90) {
      setErrorMessage("The Age is not allowed");
    } else if (phoneNumber.length < 10 || phoneNumber.length > 12) {
      setErrorMessage("phone number should be from 10 to 12 number");
    }
    setShowModal(true);
  }

  function handleCloseClick() {
    if (showModal) {
      setShowModal(false);
    }
  }

  function handleName(n) {
    return setFormInputs({ ...formInputs, name: n });
  }
  function handlePhoneNumber(n) {
    return setFormInputs({ ...formInputs, phoneNumber: n });
  }
  function handleAge(n) {
    return setFormInputs({ ...formInputs, age: n });
  }

  return (
    <div className=" body" onClick={handleCloseClick}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <h1>Requesting a Loan</h1>
        {/* title */}
        <hr />
        {/* 1 */}
        <div style={{ marginTop: "30px" }}>
          <InputComponents
            title="Name : "
            value={formInputs.name}
            handleChange={handleName}
          />
          {/* 2 */}
          <InputComponents
            title="Phone Number :"
            value={formInputs.phoneNumber}
            handleChange={handlePhoneNumber}
          />

          {/* 3 */}
          <InputComponents
            title="Age :"
            value={formInputs.age}
            handleChange={handleAge}
          />

          {/* 4 */}
          <div style={{ marginTop: "15px" }}>
            <label>Are You Employee ? </label>
            <br />
            <input
              className="inputCheck"
              type="checkbox"
              checked={formInputs.isEmployee}
              onChange={(n) => {
                return setFormInputs({
                  ...formInputs,
                  isEmployee: n.target.checked,
                });
              }}
            />
          </div>

          {/* 5 */}
          <label>Salary </label>
          <select>
            <option>less than 300$</option>
            <option>between 300$ to 600$</option>
            <option>more than 600$</option>
          </select>
          {/* submit */}
          <button
            onClick={handleFormSubmit}
            className={btnIsDisabled ? "disabled" : ""}
            disabled={btnIsDisabled}
          >
            Submit
          </button>
        </div>
      </form>
      {/* modals */}
      <Modal errorMessage={errorMessage} isVisible={showModal} />
    </div>
  );
}
