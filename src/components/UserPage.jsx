import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";

function UsersPage() {
  const [users, setUsers] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("ката болуп калды:", error);
      }
    }

    getUsers();
  }, []);

  if (!users) {
    return <Loader />;
  }

  return (
    <div>
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => navigate(`/user/${user.id}`)}
          style={{ cursor: "pointer" }}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}

export default UsersPage;