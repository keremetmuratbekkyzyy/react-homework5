import React, { useCallback, useState } from "react";
import { ChildButton } from "../ChildButton/ChildButton.jsx";
import cls from "./Counter.module.scss";

export function Counter() {
  const [count, setCount] = useState(0);
  console.log("[Counter] Рендер, count =", count);

  const handleClick = useCallback(() => {
    console.log("[Counter] handleClick");
    setCount((previousCount) => previousCount + 1);
  }, []);

  return (
    <section className={cls.panel}>
      <h2>Счётчик</h2>
      <p className={cls.count} aria-live="polite">{count}</p>
      <ChildButton onClick={handleClick} label="Увеличить" />
    </section>
  );
}
