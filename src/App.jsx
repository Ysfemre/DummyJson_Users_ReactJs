// App.jsx
import { useEffect, useMemo, useState } from "react";
import Header from "./components/header";
import UserCardList from "./components/userCardList";

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();
        setUsers(data.users || []);
      } catch (err) {
        console.error("API'den veri çekilirken hata:", err);
      }
    }
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;

    const terms = searchTerm
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return users.filter((u) => {
      const haystack = `${u.firstName} ${u.lastName} ${u.email} ${u.phone} ${u.id}`.toLowerCase();

      return terms.every((t) => haystack.includes(t));
    });
  }, [users, searchTerm]);

  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <UserCardList users={filteredUsers} />
    </>
  );
}

export default App;
