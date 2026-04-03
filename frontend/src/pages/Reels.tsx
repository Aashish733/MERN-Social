import React from 'react'
import AddPost from '../components/AddPost'
import { PostData } from '../context/postContext'
import PostCard from '../components/PostCard'
import { Loading } from '../components/Loading'

const Reels: React.FC = () => {
  const { reels, loading } = PostData()

  return (
   <>
    {loading ? (
      <Loading/>
    ) : (
      <div className="max-w-2xl mx-auto w-full px-4 pt-4 pb-20 md:pb-4">
        <AddPost type={"reel"} />
        {reels && reels.length > 0 ? (
          reels.map((reel: any) => <PostCard key={reel._id} post={reel} type="reel" />)
        ) : (
          <h1 className="text-center py-10 text-gray-500">
            {reels ? "No Reels Found" : "Loading Reels..."}
          </h1>
        )}
      </div>
    )}
   </>
  );
}

export default Reels;