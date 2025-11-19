import React from "react";
import CreatePost from "./Compoents/CreatePost";
import UpdatePost from "./Compoents/UpdatePost";
import DeletePost from "./Compoents/DeletePost";
import DisplayPosts from "./Compoents/DisplayPosts";




function App() {
  
return (
    <div>
      <h1>React Query</h1>
      <CreatePost />
      <UpdatePost/>
      <DeletePost/>
      <h1>Posts List</h1>
      <DisplayPosts/>

       
    </div>
  );
}

export default App;
