import React from "react";
import { Counter } from "./components/Counter/Counter.jsx";
import { FilteredList } from "./components/FilteredList/FilteredList.jsx";

export default function App() {
  return (
    <main className="page">
      <h1>Счётчик и список пользователей</h1>
      <Counter />
      <FilteredList />
    </main>
  );
}
