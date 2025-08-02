import axios from "axios";
import React from "react";

const Users = async () => {
  const response = await axios.get("http://localhost:3001/api/v1/user/details");
  return <div>{JSON.stringify(response.data)}</div>;
};

export default Users;
