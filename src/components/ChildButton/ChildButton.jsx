import React from "react";

export const ChildButton = React.memo(function ChildButton({ onClick, label }) {
  console.log("[ChildButton] Рендер");

  return (
    <button type="button" onClick={onClick}>
      {label}
    </button>
  );
});
