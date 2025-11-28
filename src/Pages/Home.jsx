import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section>
      <h1>Home Page</h1>
      <p>Welcome to the multi-page React application.</p>
      <p>
        Go to <Link to="/about">About</Link> or open a{" "}
        <Link to="/user/123">User profile</Link>.
      </p>
    </section>
  );
}

export default Home;