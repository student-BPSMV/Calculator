import styles from "./App.module.css";
import ButtonsContainer from "./components/Buttons";
import Display from "./components/Display";
import React, { useState } from "react";

function App() {
  let [displayValue, setDisplayValue] = useState("");

  const handleButtonClicked = (buttonText, event) => {
    if (buttonText === "=") {
      const result = eval(displayValue);
      setDisplayValue(result);
    } else if (buttonText === "C") {
      setDisplayValue("");
    } else {
      let newVal = displayValue + buttonText;
      console.log(newVal);
      setDisplayValue(newVal);
    }
  };

  return (
    <>
      <div className={styles.calculator}>
        <Display displayVal={displayValue}></Display>
        <ButtonsContainer handleButton={handleButtonClicked}></ButtonsContainer>
      </div>
    </>
  );
}

export default App;
