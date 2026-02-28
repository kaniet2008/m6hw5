import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.error("ката болуп калды:", error);
      }
    }

    getUser();
  }, [id]);

  if (!user) {
    return <Loader />;
  }

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.username}</p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.website}</p>

      <button onClick={() => navigate(-1)}>артка кайтуу</button>
    </div>
  );
}

export default UserDetail;