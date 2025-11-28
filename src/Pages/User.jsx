import React from "react";
import { useParams, Link } from "react-router-dom";

function User() {
  const { id } = useParams();

  return (
    <section>
      <h1>User Page</h1>
      <p>Currently viewing user with ID: {id}</p>

      <div style={{ marginTop: "1rem" }}>
        <Link to="/user/1">User 1</Link> | <Link to="/user/2">User 2</Link> |{" "}
        <Link to="/">Back to Home</Link>
      </div>
    </section>
  );
}

export default User;