import React, { useState } from "react";
import Display from "./Display";
import Button from "./Button";

export default function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
    } else if (btn === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Error");
      }
    } else {
      setValue(value + btn);
    }
  };

  const buttons = [
    "C", "1", "2", "+",
    "3", "4", "-", "5",
    "6", "*", "7", "8",
    "/", "=", "9", "0",
    "."
  ];

  return (
    <div className="calc-container">

      {/* CSS INSIDE COMPONENT */}
      <style>{`
        .calc-container {
          width: 260px;
          margin: 50px auto;
          border: 2px solid black;
          padding: 15px;
          background: white;
          text-align: center;
        }

        .calc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
      `}</style>

      <Display value={value} />

      <div className="calc-grid">
        {buttons.map((btn, index) => (
          <Button key={index} value={btn} onClick={handleClick} />
        ))}
      </div>

    </div>
  );
}