import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

interface UserContextType {
  loginUser: (email: string, password: string, getAllPosts: () => void) => Promise<void>;
  fetchUser: () => Promise<void>;
  user: any;
  setUser: (user: any) => void;
  isAuth: boolean;
  setIsAuth: (isAuth: boolean) => void;
  loading: boolean;
  registerUser: (formData: any, navigate: any, getAllPosts: () => void) => Promise<void>;
  logoutUser: () => Promise<void>;
  followUser: (id: string, fetchUser?: () => void) => Promise<void>;
  updateProfilePic: (id: string, formData: any, setFile: any) => Promise<void>;
  updateProfileName: (id: string, name: string, setShowInput: React.Dispatch<React.SetStateAction<boolean>>) => Promise<void>;
  updateProfileBio: (id: string, bio: string, setShowInput: React.Dispatch<React.SetStateAction<boolean>>) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>({});
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

    
  async function registerUser(formData: any, navigate: any, getAllPosts: () => void) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/register", formData);
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      navigate("/"); 
      getAllPosts()
      setLoading(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  }


  async function loginUser(email: string, password: string, getAllPosts: () => void) {
    try {
      const { data } = await axios.post(
        "/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      getAllPosts()
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  }

  async function logoutUser() {
    try {
      const { data } = await axios.get("/api/auth/logout", {
        withCredentials: true,
      });
      toast.success(data.message);
      setIsAuth(false);
      setUser({});
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  }

  async function fetchUser() {
    try {
      const { data } = await axios.get("/api/user/me", {
        withCredentials: true,
      });

      setUser(data);
      setIsAuth(true);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setIsAuth(false);
      setLoading(false);
    }
  }

  const followUser = async (id: string, fetchUser?: () => void) => {
    try {
      const { data } = await axios.post(`/api/user/follow/${id}`);
      console.log("Follow success:", data);
      toast.success(data.message);
      if (fetchUser) fetchUser(); 
    } catch (error: any) {
      console.error(
        "Follow user error:",
        error.response?.data || error.message
      );
      toast.error(error.response.data.message);
    }
  };


  async function updateProfilePic(id: string, formData: any, setFile: any) {
      try {
        const {data} =await axios.put('/api/user/'+id, formData)
        toast.success(data.message);
        setFile(null)
        fetchUser()
      } catch (error: any) {
        toast.error(error.response.data.message);

      }
  }
  
  async function updateProfileName(id: string, name: string, setShowInput: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
      const { data } = await axios.put("/api/user/" + id, {name});
      toast.success(data.message);
      setShowInput(false);
      fetchUser();
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  }
  async function updateProfileBio(id: string, bio: string, setShowInput: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
      const { data } = await axios.put("/api/user/" + id, {bio});
      toast.success(data.message);
      setShowInput(false);
      fetchUser();
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  }
  useEffect(()=>{
    fetchUser()
  },[])

  return (
    <UserContext.Provider
      value={{
        loginUser,
        fetchUser,
        user,
        setUser,
        isAuth,
        setIsAuth,
        loading,
        registerUser,
        logoutUser,
        followUser,
        updateProfilePic,
        updateProfileName,
        updateProfileBio
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => {
  const context = useContext(UserContext);
  if (!context) return {} as UserContextType;
  return context;
};
