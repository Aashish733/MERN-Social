import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MdHome } from "react-icons/md";
import { LiaHomeSolid } from "react-icons/lia";
import { IoSearchOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { BsCameraReelsFill, BsCameraReels } from "react-icons/bs";
import { BsChat, BsChatFill } from "react-icons/bs";
import { RiAccountCircleLine, RiAccountCircleFill } from "react-icons/ri";
import { UserData } from "../context/userContext";

const NavigationBar: React.FC = () => {
  const location = useLocation();
  const currentTab = location.pathname;

  const {user} =UserData()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] p-3 flex justify-around items-center z-50 md:top-0 md:bottom-0 md:left-0 md:w-20 md:flex-col md:justify-center md:gap-10 md:border-r md:border-gray-100">
      <Link to="/" className="text-2xl transition-transform hover:scale-110">
        {currentTab === "/" ? (
          <MdHome className="text-blue-500" />
        ) : (
          <LiaHomeSolid className="text-gray-500" />
        )}
      </Link>
      <Link to="/search" className="text-2xl transition-transform hover:scale-110">
        {currentTab === "/search" ? (
          <FaSearch className="text-blue-500" />
        ) : (
          <IoSearchOutline className="text-gray-500" />
        )}
      </Link>
      <Link to="/reels" className="text-2xl transition-transform hover:scale-110">
        {currentTab === "/reels" ? (
          <BsCameraReelsFill className="text-blue-500" />
        ) : (
          <BsCameraReels className="text-gray-500" />
        )}
      </Link>
      <Link to="/chat" className="text-2xl transition-transform hover:scale-110">
        {currentTab === "/chat" ? (
          <BsChatFill className="text-blue-500" />
        ) : (
          <BsChat className="text-gray-500" />
        )}
      </Link>
      <Link to="/account" className="text-2xl transition-transform hover:scale-110">
        {user?.profilePic?.url ? (
          <img
            src={user.profilePic.url}
            alt="Profile"
            className={`w-8 h-8 rounded-full object-cover border-2 ${
              currentTab === "/account" ? "border-blue-500 scale-110" : "border-transparent"
            } transition-all`}
          />
        ) : currentTab === "/account" ? (
          <RiAccountCircleFill className="text-blue-500" />
        ) : (
          <RiAccountCircleLine className="text-gray-500" />
        )}
      </Link>
    </div>
  );
};

export default NavigationBar;
