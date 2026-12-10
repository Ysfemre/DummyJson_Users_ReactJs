// UserCardList.jsx
import UserCard from "./userCard";
import "../css/UserCardList.css";

export default function UserCardList({ users }) {
  return (
    <div className="cards-root">
      <UserCard users={users} />
    </div>
  );
}
