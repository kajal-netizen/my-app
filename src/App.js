import React from "react";
import CreatePost from "./Compoents/CreatePost";
import UpdatePost from "./Compoents/UpdatePost";
import DeletePost from "./Compoents/DeletePost";
import DisplayPosts from "./Compoents/DisplayPosts";
import ReuseCompoents from "./Compoents/ReuseCompoents";
import Props from "./Compoents/Props";
import UseState from "./States/UseState";

function App() {
  
return (
    <div>
      <UseState/>
      <h1>React Query</h1>
      <CreatePost />
      <UpdatePost/>
      <DeletePost/>
      <h1>Posts List</h1>
      <DisplayPosts/>
      <ReuseCompoents/>
      <Props/>

      <h1>Hello from App</h1>

       
    </div>
  );
}

export default App;
