import React from "react";
import AddPost from "../components/AddPost";
import PostCard from "../components/PostCard";
import { PostData } from '../context/postContext';
import { Loading } from "../components/Loading";

const Home: React.FC = () => {
  const { posts, loading } = PostData(); 

  return (
   <>
    {
      loading ? 
      (<Loading/>

      ):(
         <div className="max-w-2xl mx-auto w-full px-4 pt-4">
      <AddPost type={"post"} />
      {posts && posts.length > 0 ? (
        posts.map((post: any) => (
          <PostCard
            key={post._id}
            type={"post"}
            post={post}
          />
        ))
      ) : (
        <h1 className="text-center py-10 text-gray-500">
          {posts ? "No Posts Found" : "Loading posts..."}
        </h1>
      )}
    </div>)
    }
   </>
  );
};

export default Home;
