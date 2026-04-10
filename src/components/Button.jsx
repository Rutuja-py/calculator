import React from "react";

export default function Button({ value, onClick }) {
  return (
    <>
      <style>{`
        .calc-btn {
          padding: 12px;
          font-size: 16px;
          cursor: pointer;
        }
      `}</style>

      <button
        className="calc-btn"
        onClick={() => onClick(value)}
      >
        {value}
      </button>
    </>
  );
}