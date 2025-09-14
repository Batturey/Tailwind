import React, { useState, useEffect } from "react"

const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"))
    if (storedUser) setUser(storedUser)
  }, [])

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"))
    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      setUser(storedUser)
      alert("Login successful")
      onClose()
    } else {
      alert("Invalid credentials")
    }
  }

  const handleRegister = () => {
    const newUser = { email, password }
    localStorage.setItem("user", JSON.stringify(newUser))
    setUser(newUser)
    alert("Registered successfully")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'>
      <div className='bg-white rounded-xl p-6 w-80'>
        <h2 className='text-xl font-bold mb-4'>Login / Register</h2>
        <input
          type='email'
          placeholder='Email'
          className='border p-2 w-full mb-2 rounded'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type='password'
          placeholder='Password'
          className='border p-2 w-full mb-4 rounded'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className='flex justify-between'>
          <button
            onClick={handleLogin}
            className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
          >
            Login
          </button>
          <button
            onClick={handleRegister}
            className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'
          >
            Register
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoginModal
