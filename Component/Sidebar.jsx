import Image from "next/image";
import { MdOutlineSpeed } from "react-icons/md";
import { BsCalendar2Event } from "react-icons/bs";
import { TbChartBarPopular } from "react-icons/tb";
import { RiArrowLeftRightLine } from "react-icons/ri";
import {
  FaBars,
  FaUserCircle,
  FaEnvelope,
  FaFileAlt,
  FaBox,
  FaQuestionCircle,
  FaCog,
} from "react-icons/fa";

const navItems = [
  { name: "Dashboard", icon: <MdOutlineSpeed /> },
  { name: "Events", icon: <BsCalendar2Event /> },
  { name: "Popular", icon: <TbChartBarPopular /> },
  { name: "Finances", icon: <RiArrowLeftRightLine /> },
  { name: "Messages", icon: <FaEnvelope /> },
  { name: "Documents", icon: <FaFileAlt /> },
  { name: "Products", icon: <FaBox /> },
  { name: "Help", icon: <FaQuestionCircle /> },
  { name: "Settings", icon: <FaCog /> },
];

const SideBar = () => (
  <div className="flex">
    <aside className="fixed top-0 left-0 h-screen w-64 bg-white shadow-lg flex flex-col rounded-2xl border-2 border-gray-200 items-center mt-10 z-50">
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 focus:outline-none"
        aria-label="Toggle sidebar"
      >
        <FaBars size={22} />
      </button>
      <div className="w-full flex justify-center py-6 border-b-2 border-gray-200 relative">
        <Image
          src="/images/bc.jpg"
          alt="profile picture"
          width={80}
          height={80}
          className="rounded-full"
        />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow flex items-center justify-center">
          <FaUserCircle size={28} className="text-gray-700" />
        </span>
      </div>
      <nav className="flex-1 flex flex-col items-center py-8 gap-4 w-full">
        {navItems.map((item) => (
          <button
            key={item.name}
            className="flex items-center gap-3 w-48 h-14 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-300 transition focus:outline-none relative"
            aria-label={item.name}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-semibold text-base truncate flex-1 text-left">
              {item.name}
            </span>
            {item.name === "Finances" && (
              <span className="absolute -right-24 top-1/2 -translate-y-1/2 bg-gray-800 text-white rounded px-3 py-1 text-xs shadow">
                Finances
              </span>
            )}
          </button>
        ))}
      </nav>
      <footer className="w-full text-center text-xs p-4 text-gray-500 border-t">
        © 2025 My App
      </footer>
    </aside>
  </div>
);

export default SideBar;
