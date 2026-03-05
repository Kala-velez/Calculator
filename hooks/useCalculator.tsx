import { useState } from "react";

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");
  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");
  const [operation, setOperation] = useState<string | null>(null);

  const buildNumber = (numberString: string) => {
    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        setNumber(number + numberString);
      } else if (numberString === "0" && number.includes(".")) {
        setNumber(number + numberString);
      } else if (numberString !== "0" && !number.includes(".")) {
        setNumber(numberString);
      } else {
        setNumber(number + numberString);
      }
    } else {
      setNumber(number + numberString);
    }
  };

  const selectOperation = (op: string) => {
    setOperation(op);
    setPrevNumber(number);
    setNumber("0");
  };

  const calculate = () => {
    const num1 = Number(prevNumber);
    const num2 = Number(number);

    let result = 0;

    switch (operation) {
      case "+":
        result = num1 + num2;
        break;

      case "-":
        result = num1 - num2;
        break;

      case "*":
        result = num1 * num2;
        break;

      case "/":
        result = num2 !== 0 ? num1 / num2 : 0;
        break;
    }

    setNumber(result.toString());
    setPrevNumber("0");
    setOperation(null);
  };

  const clean = () => {
    setNumber("0");
    setFormula("0");
    setPrevNumber("0");
  };

  return {
    number,
    formula,
    buildNumber,
    clean,
    selectOperation,
    calculate,
  };
};
