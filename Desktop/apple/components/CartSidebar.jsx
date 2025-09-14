import React, { useEffect, useRef } from "react"

const CartSidebar = () => {
  const listRef = useRef()

  const renderCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    if (listRef.current) {
      listRef.current.innerHTML = ""
      cart.forEach((item, index) => {
        const li = document.createElement("li")
        li.className = "flex justify-between py-2 border-b"
        li.innerHTML = `
          <span>${item.name} x${item.quantity}</span>
          <div class="flex items-center space-x-2">
            <span>$${item.price * item.quantity}</span>
            <button data-index="${index}" class="text-red-500 hover:text-red-700">✖️</button>
          </div>
        `
        listRef.current.appendChild(li)
        li.querySelector("button").onclick = () => {
          cart.splice(index, 1)
          localStorage.setItem("cart", JSON.stringify(cart))
          renderCart()
          const countEl = document.querySelector("header span")
          if (countEl)
            countEl.innerText = cart.reduce((sum, p) => sum + p.quantity, 0)
        }
      })
    }
  }

  useEffect(() => {
    renderCart()
  }, [])

  return (
    <div
      id='cart-sidebar'
      className='fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform translate-x-full transition-transform z-50'
    >
      <div className='p-6 flex justify-between items-center border-b'>
        <h3 className='text-xl font-bold'>Your Cart</h3>
        <button
          onClick={() =>
            document
              .getElementById("cart-sidebar")
              .classList.add("translate-x-full")
          }
        >
          ✖️
        </button>
      </div>
      <ul ref={listRef} className='p-6'></ul>
    </div>
  )
}

export default CartSidebar
