import React, { useState } from "react";
import UpdatePost from "./UpdatePost";

const Props = () => {
  const [submittedPosts, setSubmittedPosts] = useState([]);

  const handlePostSubmit = (post) => {
    setSubmittedPosts((prev) => [...prev, post]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Reusable Components with Props
        </h1>

        <div className="grid gap-4 md:grid-cols-2">
          <UpdatePost
            defaultTitle="title 1"
            defaultBody="body 1"
            onSubmit={handlePostSubmit}
          />

          <UpdatePost
            defaultTitle="title 2"
            defaultBody="body 2"
            onSubmit={handlePostSubmit}
          />
        </div>

        <h2 className="mt-8 mb-3 text-xl font-semibold text-gray-800">
          Submitted Posts
        </h2>

        {submittedPosts.length === 0 ? (
          <p className="text-sm text-gray-500">
            No posts submitted yet. Update any post to see it here.
          </p>
        ) : (
          <ul className="space-y-2">
            {submittedPosts.map((post, index) => (
              <li
                key={index}
                className="rounded-md border border-gray-200 bg-white p-3 text-sm shadow-sm"
              >
                <div className="font-semibold text-gray-800">
                  {post.title}
                </div>
                <div className="text-gray-600">{post.body}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Props;
