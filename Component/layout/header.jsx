import { CiBank, CiHome } from "react-icons/ci";
import { LuPackage } from "react-icons/lu";
import { BiWallet } from "react-icons/bi";
import { PiMouseMiddleClickThin } from "react-icons/pi";

const Header = () => (
  <header className="bg-white shadow-lg rounded-2xl border-2 border-gray-200 mx-auto mt-6 w-[90vw] max-w-[1400px] h-[80px] flex items-center px-8 z-50">
    <div className="flex items-center gap-3">
      <a href="/" className="flex items-center gap-2">
        <CiBank
          size={36}
          className="bg-gray-800 text-yellow-400 p-2 rounded-full shadow"
          aria-label="Banking icon"
        />
        <span className="text-gray-800 font-extrabold text-lg">Banking</span>
      </a>
    </div>
    <nav className="flex gap-8 ml-16 text-gray-800">
      <div className="flex gap-2 items-center group cursor-pointer">
        <CiHome
          size={22}
          className="transition-transform duration-300 group-hover:scale-125"
          aria-label="Home icon"
        />
        <span className="font-bold">Home</span>
      </div>
      <div className="flex gap-2 items-center group cursor-pointer">
        <LuPackage
          size={22}
          className="transition-transform duration-300 group-hover:scale-125"
          aria-label="Services icon"
        />
        <span className="font-bold">Services</span>
      </div>
      <div className="flex gap-2 items-center group cursor-pointer">
        <BiWallet
          size={22}
          className="transition-transform duration-300 group-hover:scale-125"
          aria-label="Pricing icon"
        />
        <span className="font-bold">Pricing</span>
      </div>
      <div className="flex gap-2 items-center group cursor-pointer">
        <PiMouseMiddleClickThin
          size={22}
          className="transition-transform duration-300 group-hover:scale-125"
          aria-label="Features icon"
        />
        <span className="font-bold">Features</span>
      </div>
    </nav>
    <a className="ml-auto bg-yellow-400 text-gray-800 px-5 py-2 rounded-full font-bold shadow transition-transform duration-150 hover:scale-105 cursor-pointer">
      Open Account
    </a>
  </header>
);

export default Header;
