import React from "react";
import axios from "axios";

async function getBlogs() {
  return await axios.get("https://jsonplaceholder.typicode.com/todos");
}

const Blogs = async () => {
  const blogs = await getBlogs();
  console.log("Blogs: ", blogs);

  return <div>{JSON.stringify(blogs.data)}</div>;
};
 
export default Blogs;
   