import styles from "./Buttons.module.css";

function ButtonsContainer({ handleButton }) {
  const buttonsNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "9",
    "0",
    ".",
    "=",
  ];

  return (
    <div className={styles.btn_container}>
      {buttonsNames.map((buttonName) => (
        <button
          key={buttonName}
          className={styles.button}
          onClick={(event) => {
            handleButton(buttonName, event);
          }}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
}

export default ButtonsContainer;
