import { useState } from "react";
import "../css/userCard.css";

export default function UserCard({ users = [] }) {
  let idPrefix = "usercardid-";
  const [openIndex, setOpenIndex] = useState(null); 

  if (!users.length) {
    return <div className="Container">No users found.</div>;
  }

  const toggleDetails = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="Container">
      {users.map((user, index) => (
        <div className="user" key={idPrefix + index}>
          <div className="userInfo">
            <div className="userImage">
              <img className="img" src={user.image} alt="User Icon" />
            </div>
            <div className="userInf">
              <div className="name">{user.firstName}</div>
              <div className="lastName">{user.lastName}</div>
              <div className="age">{user.age}</div> 
            </div>
          </div>

          <div className="DetailBtn">
            <button onClick={() => toggleDetails(index)}>
              {openIndex === index ? (
                <>
                  Hide Details <i className="fa-solid fa-circle-up"></i>
                </>
              ) : (
                <>
                  Show Details <i className="fa-solid fa-circle-down"></i>
                </>
              )}
            </button>
          </div>

          <div
            className="usersDetailsContainer"
            style={{
              display: openIndex === index ? "flex" : "none",
            }}
          >
            <div className="userDetails">
              <div className="id">{user.id}</div>
              <div className="mail"> {user.email}</div>
              <div className="phone">{user.phone}</div>
              <div className="adress">{user.address?.address}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
