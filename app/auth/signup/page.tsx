"use client";

import axios from "axios";
import React from "react";

const Signup = () => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <h1>Sign up</h1>
      <div className="border p-2">
        <input
          type="text"
          placeholder="email"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="text"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        onClick={async () => {
          await axios.post("http://localhost:3001/api/v1/signup", {
            username,
            password,
          });
        }}
      >
        Submit
      </button>
    </div>
  );
};

export default Signup;
