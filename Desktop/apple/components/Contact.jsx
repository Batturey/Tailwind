import React, { useState } from "react"

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message sent!")
    setForm({ name: "", email: "", message: "" })
  }

  return (
    <section id='contact' className='py-12 bg-gray-50'>
      <div className='max-w-6xl mx-auto px-4'>
        <h2 className='text-3xl font-bold mb-8 text-center'>Contact Us</h2>
        <form
          onSubmit={handleSubmit}
          className='max-w-md mx-auto flex flex-col gap-4'
        >
          <input
            type='text'
            placeholder='Name'
            className='border p-2 rounded'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type='email'
            placeholder='Email'
            className='border p-2 rounded'
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            placeholder='Message'
            className='border p-2 rounded'
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button className='bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700'>
            Send
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
