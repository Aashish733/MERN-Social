import axios from "axios";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import toast from "react-hot-toast";

interface PostContextType {
  getAllPosts: () => Promise<void>;
  reels: any[];
  posts: any[];
  addPost: (formData: any, setFile: (val: any) => void, setCaption: (val: string) => void, setFilePrev: (val: string) => void, type: string) => Promise<void>;
  likePost: (id: string) => Promise<void>;
  addComment: (id: string, comment: string, setComment: (val: string) => void) => Promise<void>;
  loading: boolean;
  addLoading: boolean;
  deletePost: (id: string) => Promise<void>;
  deleteComment: (postId: string, commentId: string) => Promise<void>;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostContextProvider = ({ children }: { children: ReactNode }) => {

    const [posts, setPosts] = useState<any[]>([]);
    const [reels, setReels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [lastCallTime, setLastCallTime] = useState(0);

    async function getAllPosts() {
        // Prevent excessive calls - only allow one call per 2 seconds
        const now = Date.now();
        if (now - lastCallTime < 2000) {
          return;
        }
        
        if (isLoading) {
          return;
        }

        setIsLoading(true);
        setLastCallTime(now);

        try {
            const {data} = await axios.get("/api/post/all")

            setPosts(data.posts);
            setReels(data.reels);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        } finally {
            setIsLoading(false);
        }
    }   

    async function likePost(id: string) {
        try {
          const {data} = await axios.post(`/api/post/like/${id}`)

          toast.success(data.message);
          getAllPosts();
        } catch (error: any) {
          toast.error(error.response.data.message);
        }
    }
  

    const [addLoading, setAddLoading] = useState(false);
    async function addPost(formData: any, setFile: (val: any) => void, setCaption: (val: string) => void, setFilePrev: (val: string) => void, type: string) {
      try {
        setAddLoading(true);
        const { data } = await axios.post(
          `/api/post/new?type=${type}`,
          formData
        ); 
        toast.success(data.message);
        getAllPosts();
        setFile("");
        setCaption("");
        setFilePrev("");
        setAddLoading(false);
      } catch (error: any) {
        console.error("Frontend error:", error);
        toast.error(error.response?.data?.message );
        setAddLoading(false);
      }
    }

    async function addComment(id: string, comment: string, setComment: (val: string) => void) {
      try {
        const {data} = await axios.post(`/api/post/comment/${id}`, {comment})
        toast.success(data.message);
        getAllPosts();
        setComment('')
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
    }

    async function deletePost(id: string) {
      setAddLoading(true);
      try {
       const {data} = await axios.delete(`/api/post/${id}`)
        toast.success(data.message);
        getAllPosts();
        setAddLoading(false);
      } catch (error: any) {
        toast.error(error.response.data.message);
        setAddLoading(false);
      }
    }

     async function deleteComment(postId: string, commentId: string) {
       try {
         const { data } = await axios.delete(
           `/api/post/comment/${postId}?commentId=${commentId}`
         );

         toast.success(data.message);
         getAllPosts();
       } catch (error: any) {
         toast.error(error.response.data.message);
       }
     }

      useEffect(() => {
        getAllPosts();
      }, []);


    return <PostContext.Provider value={{getAllPosts, reels,posts, addPost, likePost, addComment, loading, addLoading, deletePost ,deleteComment}}>{children}</PostContext.Provider>;
}


export const PostData = () => {
  const context = useContext(PostContext);
  if (!context) return {} as PostContextType;
  return context;
};