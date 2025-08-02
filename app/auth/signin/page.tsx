"use client";

import axios from "axios";
import React from "react";

const Signin = () => {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <h1>Sign in</h1>
      <div className="border p-2">
        <input type="text" placeholder="email" />
        <input type="text" placeholder="password" />
      </div>
      <button
        onClick={() => {
          axios.post("http://localhost:3000/api/v1/signin");
        }}
      >
        Submit
      </button>
    </div>
  );
};

export default Signin;
