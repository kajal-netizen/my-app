import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import "./UpdatePost.css";


const UpdatePost = ({ defaultTitle, defaultBody, onSubmit }) => {
  const [title, setTitle] = useState(defaultTitle || "");
  const [body, setBody] = useState(defaultBody || "");

  const mutation = useMutation(
    (updatedPost) =>
      axios.put("https://jsonplaceholder.typicode.com/posts/1", updatedPost),
    {
      onSuccess: () => {
        if (onSubmit) {
          onSubmit({ title, body });
        }
      },
    }
  );

  const submitData = () => {
    mutation.mutate({ title, body });
  };

  return (
    <div className="update-post-card">
      <h2 className="update-post-title">Update Post</h2>

      <div className="update-post-fields">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="input input-pill"
        />

        <input
          type="text"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Body"
          className="input input-regular"
        />
      </div>

      <button
        onClick={submitData}
        disabled={mutation.isLoading}
        className="btn-primary"
      >
        {mutation.isLoading ? "Updating..." : "Update"}
      </button>

      <div className="update-post-status">
        {mutation.isError && (
          <span className="status-error">
            Error: {mutation.error.message}
          </span>
        )}

        {mutation.isSuccess && (
          <span className="status-success">
            Post updated! Title: <b>{title}</b>, Body: <b>{body}</b>
          </span>
        )}
      </div>
    </div>
  );
};

export default UpdatePost;
