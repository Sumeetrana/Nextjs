import React from "react";

const BlogPage = ({
  params,
}: {
  params: {
    blogId: string;
  };
}) => {
  const blogId = params.blogId;
  return <div>BlogPage: {blogId}</div>;
};

export default BlogPage;
