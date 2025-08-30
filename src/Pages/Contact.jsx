import React, { useState } from 'react'

const Contact = () => {

  const [Name, setName] = useState('')
  const [Email, setEmail] = useState('')
  const [TextArea, setTextArea] = useState('')

  const submitHandler = (e) => {
    e.preventDefault();
    setName('')
    setEmail('')
    setTextArea('')
  }


  return (
    <div className='w-full min-h-screen px-10 flex items-center justify-center'>
      <form onSubmit={submitHandler} className='py-10 flex flex-col'>
        <input
        value={Name}
        onChange={(e) => {
          setName(e.target.value)
        }}
        required
        className='w-[30vw] outline-none border border-amber-900 px-4 py-2 text-2xl mb-4 rounded-xl' placeholder='Enter Your Name' type="text" />
        <input
        value={Email}
        onChange={(e) => {
          setEmail(e.target.value)
        }}
        required 
        className='w-[30vw] outline-none border border-amber-900 px-4 py-2 text-2xl mb-4 rounded-xl' placeholder='Enter Your Email' type="email" />
        <textarea
        value={TextArea}
        onChange={(e) => {
          setTextArea(e.target.value)
        }}
        required
        className='outline-none border border-amber-900 px-4 py-2 text-xl rounded-xl resize-none' placeholder='Enter Your Message' cols="30" rows="10"></textarea>
        <button className='py-2 text-xl rounded-xl border border-amber-900 mt-5 cursor-pointer'>Submit</button>
      </form>
    </div>
  )
}

export default Contact