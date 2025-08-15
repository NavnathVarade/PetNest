import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import axios from "axios";

import { setLoading, setUser } from "./redux/slices/userSlice";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/Signup";
import Discover from "./pages/Discover";
import Upload from "./pages/Upload";
import ChatWithAi from "./pages/ChatWithAi";
import PetData from "./pages/PetData";
import ChatPage from "./pages/ChatPage";
import Profile from "./pages/Profile";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignupPage /> },
  { path: "/explore", element: <Discover /> },
  { path: "/upload", element: <Upload /> },
  { path: "/chatwithai", element: <ChatWithAi /> },
  { path: "/pet/:id", element: <PetData /> },
  { path: "/profile", element: <Profile /> },
  { path: "/chat", element: <ChatPage /> },
]);

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_PATH}/api/isAuthenticated`,
          { withCredentials: true }
        );
        const userData = res.data?.data;
        if (userData?.emailId) {
          dispatch(
            setUser({
              name: userData.name,
              email: userData.emailId,
            })
          );
        }
      } catch (err) {
        console.error("User not authenticated", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchUser();
  }, [dispatch]);

  return <RouterProvider router={router} />;
}

export default App;
