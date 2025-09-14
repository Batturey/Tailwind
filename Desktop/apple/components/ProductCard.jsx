import React, { useRef } from "react"

const ProductCard = ({ product }) => {
  const quantityRef = useRef(1)

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const existing = cart.find((p) => p.id === product.id)
    if (existing) {
      existing.quantity += parseInt(quantityRef.current.value)
    } else {
      cart.push({ ...product, quantity: parseInt(quantityRef.current.value) })
    }
    localStorage.setItem("cart", JSON.stringify(cart))
    // Update navbar cart count
    const countEl = document.querySelector("header span")
    if (countEl)
      countEl.innerText = cart.reduce((sum, p) => sum + p.quantity, 0)
    alert("Added to cart!")
  }

  return (
    <div className='bg-white rounded-2xl shadow hover:shadow-lg transition p-6 flex flex-col hover:scale-105'>
      <img
        src={product.image}
        alt={product.name}
        className='h-48 w-full object-cover rounded-xl mb-4'
      />
      <h3 className='text-xl font-semibold mb-1'>{product.name}</h3>
      <p className='text-gray-600 flex-1'>{product.description}</p>
      <div className='flex items-center mt-4 space-x-2'>
        <input
          type='number'
          min='1'
          defaultValue='1'
          ref={quantityRef}
          className='w-16 border p-1 rounded text-center'
        />
      </div>
      <div className='mt-4 flex items-center justify-between'>
        <span className='text-lg font-bold'>${product.price}</span>
        <button
          onClick={addToCart}
          className='bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800'
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
