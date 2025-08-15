// pages/Home.tsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import {
  MdAssignmentTurnedIn,
  MdContactMail,
  MdHome,
  MdSearch,
} from "react-icons/md";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPaw,
} from "react-icons/fa";

import Navbar from "@/components/Navbar";
import type { RootState } from "@/redux/types";
import { unsetUser } from "@/redux/slices/userSlice";
import logout from "@/utils/logout";

import main_img from "@/assets/main.jpg";
import dog1 from "@/assets/home1.jpg";
import dog2 from "@/assets/home2.jpg";
import dog3 from "@/assets/home3.jpg";
import dog4 from "@/assets/home4.jpg";
import dog5 from "@/assets/home5.png";
import newsletter_img from "@/assets/home6.jpg";

const HOW_TO_ADOPT = [
  {
    title: "Find your match",
    desc: "Explore our website and find the perfect pet that steals your heart.",
    icon: <MdSearch className="text-green-800 text-3xl mb-4" />,
  },
  {
    title: "Contact and meet",
    desc: "Connect with shelters and schedule a meet-up for your future friend.",
    icon: <MdContactMail className="text-green-800 text-3xl mb-4" />,
  },
  {
    title: "Complete paperwork",
    desc: "Finalize the adoption process with paperwork.",
    icon: <MdAssignmentTurnedIn className="text-green-800 text-3xl mb-4" />,
  },
  {
    title: "Take them home",
    desc: "Bring your new family member home and start your journey together!",
    icon: <MdHome className="text-green-800 text-3xl mb-4" />,
  },
];

const Home = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (result) {
        dispatch(unsetUser());
        navigate("/");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    // If needed, perform auth/session checks here
  }, []);

  return (
    <div className="relative">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between w-full h-screen bg-[#1A4B29] text-white overflow-hidden">
        {/* Mobile-only BG Image */}
        <div className="absolute inset-0 md:hidden">
          <img
            src={main_img}
            alt="home"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        <div className="relative w-full md:w-1/2 py-24 md:py-0 px-6 md:px-14 z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Unconditional Love. Adopt Your New Best Friend Today.
          </h1>
          <p className="text-lg md:text-xl mb-6 max-w-xl leading-relaxed">
            Thousands of rescue pets are waiting for a second chance — and
            someone like you.
          </p>
          <Link to="/discover">
            <button className="mt-8 px-6 py-3 bg-white text-[#1A4B29] border-2 border-[#1A4B29] rounded-lg text-lg font-medium hover:bg-[#1A4B29] hover:text-white transition-colors">
              Adopt Now!
            </button>
          </Link>
        </div>

        {/* Desktop-only Image */}
        <div className="hidden md:block w-full md:w-1/2 h-full">
          <img
            src={main_img}
            alt="hero"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="flex flex-col md:flex-row items-center justify-center bg-[#F8F8F8] px-6 md:px-14 py-16 md:py-20">
        <div className="grid grid-cols-2 gap-3 md:gap-4 w-full md:w-1/2">
          {[dog1, dog2, dog3, dog4].map((img, idx) => (
            <div
              key={idx}
              className="aspect-square md:aspect-[4/3] overflow-hidden rounded-xl"
            >
              <img
                src={img}
                alt="Adoptable pet"
                className="w-full h-full object-cover hover:scale-105 transition-transform"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a1a1a] mb-6 leading-tight">
            Give your pet a loving home.
          </h2>
          <p className="text-base md:text-lg text-[#6B6B6B] mb-6 max-w-md leading-relaxed">
            Join our community of pet lovers and find the perfect companion for
            your family.
          </p>
          <Link to="/upload">
            <button className="mt-6 px-6 py-3 bg-black text-white rounded-md text-lg font-medium hover:bg-[#1A4B29] transition-colors">
              Rehome Now!
            </button>
          </Link>
        </div>
      </section>

      {/* How to Adopt Section */}
      <section className="flex flex-col-reverse md:flex-row justify-center w-full px-6 md:px-14 py-16 md:py-20">
        <div className="w-full md:w-1/2 mb-8 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-6">
            How to adopt your new pet
          </h2>
          <p className="text-base md:text-lg text-[#6B6B6B] mb-10 max-w-md leading-relaxed">
            Enter your dog, cat, or small animal’s location. Type in your city
            to find pets available near you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HOW_TO_ADOPT.map((step, idx) => (
              <div
                key={idx}
                className="p-6 border border-[#d9e7dd] rounded-xl bg-white shadow-sm hover:shadow-md transition"
              >
                {step.icon}
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-base text-[#6B6B6B]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 md:pl-12">
          <img
            src={dog5}
            alt="happy adopted pet"
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        </div>
      </section>

      {/* chatbot section */}
      <section className="w-full bg-[#F8F8F8] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Chat UI */}
          <div className="w-full md:w-1/2 relative p-8 bg-white/40 backdrop-blur-md border border-green-200 rounded-3xl shadow-2xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#1A4B29] text-white rounded-full flex items-center justify-center shadow-lg">
                <FaPaw size={24} />
              </div>
              <h3 className="ml-4 text-2xl md:text-3xl font-bold text-[#1A1A1A]">
                Pet Care AI Buddy
              </h3>
            </div>

            <div className="h-72 overflow-y-auto flex flex-col gap-4">
              {/* AI Bubble */}
              <div className="flex justify-start w-full animate-fadeIn">
                <div className="flex items-end gap-2 max-w-[80%]">
                  <div className="bg-white text-[#1A1A1A] border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                    🐾 Hi! I’m your pet care buddy. Ask me anything about your
                    furry friends!
                  </div>
                </div>
              </div>

              {/* Human Bubble */}
              <div className="flex justify-end w-full animate-fadeIn">
                <div className="flex items-end gap-2 max-w-[80%]">
                  <div className="bg-[#1A4B29] text-white px-4 py-3 rounded-2xl rounded-br-none shadow-sm">
                    What’s the best diet for a puppy?
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center text-xs font-bold">
                    YOU
                  </div>
                </div>
              </div>

              {/* AI Bubble */}
              <div className="flex justify-start w-full animate-fadeIn">
                <div className="flex items-end gap-2 max-w-[80%]">
                  <div className="bg-white text-[#1A1A1A] border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                    Puppies need high-quality puppy food, plenty of fresh water,
                    and lots of love! 🐶❤️
                  </div>
                </div>
              </div>
            </div>

            {/* Input */}
            <form className="flex mt-6 relative max-w-full">
              <input
                type="text"
                placeholder="Ask PetNest AI..."
                className="w-full px-5 py-3 pr-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A4B29] focus-visible:ring-[#1A4B29] transition bg-white/70 backdrop-blur placeholder:text-[#6B6B6B]"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 rounded-full px-3 bg-[#1A4B29] text-white hover:bg-[#163b20] flex items-center justify-center transition"
              >
                <FiArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Text + CTA */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-6 leading-tight">
              Get Expert Pet Care Tips Instantly!
            </h2>
            <p className="text-lg text-[#6B6B6B] mb-6 max-w-md leading-relaxed">
              Wondering about feeding, training, grooming, or health? Our AI
              buddy is here to answer your pet care questions 24/7.
            </p>
            <Link to="/chatwithai">
              <button className="inline-block px-8 py-4 bg-[#1A4B29] text-white rounded-full text-lg font-semibold shadow hover:bg-green-900 transition">
                Chat Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="w-full bg-[#1A4B29] text-white">
        <div className="flex flex-col md:flex-row items-center w-full">
          {/* Left: Image */}
          <div className="w-full md:w-[42%] h-full flex">
            <img
              src={newsletter_img}
              alt="Person playing with adopted pets"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Text + Form */}
          <div className="w-full md:w-1/2 py-12 md:py-20 px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Subscribe to Our Newsletter for Pet Updates and News!
            </h2>
            <p className="mb-6 text-lg text-green-100 max-w-lg leading-relaxed">
              Stay in the loop with the latest updates, local adoption news,
              event announcements, and heartwarming stories.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Type your email here..."
                className="w-full sm:w-auto flex-grow px-4 py-3 rounded-md text-green-900 placeholder-green-700 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-white text-green-900 font-semibold px-6 py-3 rounded-md hover:bg-green-100 transition"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A1A12] text-gray-300 px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-white">PetNest</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Your trusted place to find a loving pet or help an animal find a
              forever home. Join our mission to make every tail wag happily.
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-white transition-colors duration-300"
              >
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-white transition-colors duration-300"
              >
                <FaTwitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-white transition-colors duration-300"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="hover:text-white transition-colors duration-300"
              >
                <FaYoutube className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-white transition-colors duration-300"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Adopt */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Adopt</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Browse Pets
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Rehome a Pet
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Adoption Tips
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Pet Care Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Learn</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Our Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Chat with AI
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">About</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  Donate
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} PetNest. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;



