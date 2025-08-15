import { useSelector } from "react-redux";
import type { RootState } from "@/redux/types";
import PetCard from "../PetCard";
import exampleImg from "@/assets/samp_dog.jpeg";
import type { Dispatch, SetStateAction } from "react";

interface UserDetailProps {
  showSidebar?: boolean;
  setShowSidebar?: Dispatch<SetStateAction<boolean>>;
}

export default function UserDetail({ showSidebar, setShowSidebar }: UserDetailProps) {
  const userData = useSelector((state: RootState) => state.user);

  const mockPets = Array(6).fill(null).map((_, i) => ({
    id: i,
    image: exampleImg,
    name: "Rocket",
    gender: "Male",
    breed: "Husky",
    location: "Kolkata",
  }));

  return (
    <div className="h-full w-full overflow-auto bg-[#f5f5f5] px-6 py-8">
      <div className="mb-8 flex items-center gap-4">
        <button onClick={() => setShowSidebar && setShowSidebar(!showSidebar)} className="md:hidden focus:outline-none" aria-label="Toggle Sidebar">
          <span className="material-symbols-outlined cursor-pointer">menu</span>
        </button>
        <h1 className="text-3xl font-semibold text-[#1A4B29]">My Account</h1>
      </div>

      <ul className="mb-8 space-y-2 text-[#333]">
        <li>
          <strong className="text-[#1A4B29]">Name:</strong> {userData.name}
        </li>
        <li>
          <strong className="text-[#1A4B29]">Email:</strong> {userData.email}
        </li>
      </ul>

      <PetSection title="Adopted Pets" pets={mockPets} />
      <PetSection title="Pets Rehomed" pets={mockPets} />
    </div>
  );
}

interface Pet {
  id: number;
  image: string;
  name: string;
  gender: string;
  breed: string;
  location: string;
}

interface PetSectionProps {
  title: string;
  pets: Pet[];
}

function PetSection({ title, pets }: PetSectionProps) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-2xl font-semibold text-[#1A4B29]">{title}</h2>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {pets.map((pet) => (
          <li key={pet.id}>
            <PetCard {...pet} />
          </li>
        ))}
      </ul>
    </section>
  );
}
