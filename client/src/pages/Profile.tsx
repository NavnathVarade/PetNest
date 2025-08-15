import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/types";
import { Link, useNavigate } from "react-router-dom";
import UserDetail from "@/components/ui/UserDetail";
import profilePic from "@/assets/profile.png";

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(1);
  const user = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user.isLoading && !user.isAuth) {
      navigate("/login");
    }
  }, [user.isAuth, user.isLoading, navigate]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#1A4B29] text-white flex flex-col p-6 gap-8 md:h-screen">
        <div className="flex items-center gap-4">
          <img
            src={profilePic}
            alt="Profile"
            className="w-12 h-12 rounded-full border-2 border-white object-cover"
          />
          <h2 className="font-semibold text-lg truncate">{user.name}</h2>
        </div>

        <nav className="flex flex-col gap-2">
          <button
            onClick={() => setActiveTab(1)}
            className={`w-full py-2 px-4 rounded-md text-left font-medium transition ${
              activeTab === 1 ? "bg-white text-[#1A4B29]" : "hover:bg-white hover:text-[#1A4B29]"
            }`}
          >
            My Account
          </button>

          <Link
            to="/chatwithai"
            className="w-full py-2 px-4 rounded-md text-left bg-white text-[#1A4B29] font-medium hover:bg-green-100 transition"
          >
            Go to Chat
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-[#F8F8F8]">
        {activeTab === 1 && <UserDetail />}
      </main>
    </div>
  );
};

export default Profile;
