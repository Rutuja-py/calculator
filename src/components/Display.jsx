import React from "react";

export default function Display({ value }) {
  return (
    <>
      <style>{`
        .calc-display {
          width: 100%;
          height: 50px;
          margin-bottom: 10px;
          font-size: 18px;
          padding: 5px;
        }
      `}</style>

      <input
        type="text"
        value={value}
        readOnly
        className="calc-display"
      />
    </>
  );
}