// Header.jsx
import { useEffect, useState } from "react";
import "../css/header.css";

export default function Header({ searchTerm, setSearchTerm }) {
  const [local, setLocal] = useState(searchTerm || "");

  useEffect(() => {
    setLocal(searchTerm || "");
  }, [searchTerm]);

  useEffect(() => {
    const id = setTimeout(() => {
      setSearchTerm(local);
    }, 300);

    return () => clearTimeout(id);
  }, [local, setSearchTerm]);

  return (
    <input
      type="text"
      placeholder=" Search on Users 🔎 "
      name="searchInput"
      value={local}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
}
