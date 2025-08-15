import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import PetPageCard from "@/components/PetPageCard";
import Loading from "@/components/LoadingComponent";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setChats, setActiveChatIndex } from "@/redux/slices/userChatSlice";
import type { RootState } from "@/redux/types";

interface OwnerInfo {
  name: string;
  photo: string;
  emailId: string;
}

interface PetDataType {
  Image: string;
  name: string;
  type: string;
  personality: string;
  breed: string;
  color: string;
  gender: string;
  weight: string;
  city: string;
  age: string;
  owner: OwnerInfo;
}

const PetData: React.FC = () => {
  const [data, setData] = useState<PetDataType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    const fetchPetData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_PATH}/api/pet/${id}`
        );
        const payload = res.data?.data ?? res.data;
        if (!payload) throw new Error("No pet data");
        setData(payload);
      } catch (err) {
        console.error("Failed to load pet data:", err);
        setError("Something went wrong while loading the pet info.");
      } finally {
        setLoading(false);
      }
    };

    fetchPetData();
  }, [id]);

  if (loading) return <Loading />;
  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-red-500 font-semibold text-lg">{error ?? "Pet not found."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Pet Image */}
          <div className="flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl w-full max-w-xs aspect-square border-4 border-white">
              <img
                src={data.Image}
                alt={data.name}
                className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </div>

          {/* Pet Info & Owner */}
          <div className="md:col-span-2 flex flex-col gap-10">
            <section className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-md border border-gray-200">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#1A4B29] mb-4">
                Hi, I’m {data.name} 🐶
              </h1>
              <p className="text-lg text-gray-600 mb-6">Here’s a little bit about me 👇</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-base md:text-lg">
                <Info label="Type" value={data.type} />
                <Info label="Personality" value={data.personality} />
                <Info label="Breed" value={data.breed} />
                <Info label="Color" value={data.color} />
                <Info label="Gender" value={data.gender} />
                <Info label="Weight" value={`${data.weight} kg`} />
                <Info label="City" value={data.city} />
                <Info label="Age" value={`${data.age} year(s)`} />
              </div>
            </section>

            {/* Owner Chat Card */}
            <PetPageCard owner={data.owner} name={data.name} />
          </div>
        </div>
      </main>
    </div>
  );
};

const Info: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <p>
    <span className="font-semibold">{label}:</span> {value}
  </p>
);

export default PetData;
