import React, { useRef, useEffect } from "react"

const Navbar = ({ onLoginClick }) => {
  const cartCountRef = useRef(0)

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    cartCountRef.current.innerText = cart.length
  }, [])

  const handleCartClick = () => {
    const sidebar = document.getElementById("cart-sidebar")
    if (sidebar) sidebar.classList.toggle("translate-x-full")
  }

  return (
    <header className='bg-white shadow-md sticky top-0 z-50'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6'>
        <div
          className='text-2xl font-bold text-blue-600 cursor-pointer'
          onClick={() => window.scrollTo(0, 0)}
        >
          AppleShop
        </div>

        <nav className='hidden md:flex space-x-6'>
          <a href='#about' className='text-gray-700 hover:text-blue-600'>
            About
          </a>
          <a href='#products' className='text-gray-700 hover:text-blue-600'>
            Products
          </a>
          <a href='#contact' className='text-gray-700 hover:text-blue-600'>
            Contact Us
          </a>
        </nav>

        <div className='flex items-center space-x-4'>
          <button
            onClick={onLoginClick}
            className='text-gray-700 hover:text-blue-600'
          >
            Login
          </button>
          <button
            onClick={handleCartClick}
            className='relative text-gray-700 hover:text-blue-600'
          >
            🛒
            <span
              ref={cartCountRef}
              className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'
            >
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
