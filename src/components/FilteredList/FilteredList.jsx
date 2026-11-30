import React, { useCallback, useMemo, useState } from "react";
import cls from "./FilteredList.module.scss";

const initialUsers = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

export function FilteredList() {
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");
  console.log("[FilteredList] Рендер");

  const searchTerm = query.trim().toLowerCase();
  const filteredUsers = useMemo(() => {
    console.log("[FilteredList] Вычисление фильтра");
    return users.filter((user) => user.name.toLowerCase().includes(searchTerm));
  }, [users, searchTerm]);

  const handleAddUser = useCallback(() => {
    console.log("[FilteredList] handleAddUser");
    setUsers((previousUsers) => {
      const nextId = previousUsers.length + 1;
      return [...previousUsers, { id: nextId, name: `User ${nextId}` }];
    });
  }, []);

  return (
    <section className={cls.panel}>
      <h2>Пользователи</h2>

      <label className={cls.label} htmlFor="user-search">Поиск по имени</label>
      <input
        className={cls.input}
        id="user-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Например, Alice"
      />

      {filteredUsers.length > 0 ? (
        <ul className={cls.list}>
          {filteredUsers.map(({ id, name }) => <li key={id}>{name}</li>)}
        </ul>
      ) : (
        <p className={cls.empty}>Пользователи не найдены.</p>
      )}

      <button type="button" onClick={handleAddUser}>Добавить пользователя</button>
    </section>
  );
}
