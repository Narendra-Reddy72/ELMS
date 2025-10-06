import { useState } from "react"
import axios  from "axios"
const Login = () =>{
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const payload = {email,password}
            const response = await axios.post('http://localhost:3000/api/auth/login',payload)
            console.log(response.data)
        }catch(err){
            console.error(err)
        }
    }
  return (
    <div className='flex justify-center items-center flex-col shadow-2xl min-h-screen'>
    <div className=' flex flex-col border:none rounded-lg shadow-2xl p-6 w-full max-w-md'>
        <h1 className='p-0.5 text-3xl text-center'>User Login Form</h1>
        <div>
            <form  className='text-2xl' action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input 
                    className='shadow appearance-none text-2xl py-2 px-3 focus:outline-none focus:shadow-outline leading-tight text-gray-700 w-full border rounded-md'
                    type="text" 
                    id='email' 
                    name='email'  
                    value={email} 
                    onChange={(e)=>setEmail(e.target.value)} 
                    placeholder='Enter your email' required />
                </div>
                    <div>
                    <label htmlFor="password">Password</label>
                    <input 
                    className='shadow appearance-none text-2xl py-2 px-3 focus:outline-none focus:shadow-outline leading-tight text-gray-700 w-full border rounded-md'
                    type="password" 
                    id='password' 
                    name='password' 
                    value={password} 
                    onChange={(e)=>setPassword(e.target.value)} 
                    placeholder='Enter your Password' required/>
                </div>
                 <div className='flex justify-between mt-4'>
                    <button type='submit' className='bg-blue-500 text-white py-2 px-6 rounded focus:outline-none focus:shadow-outline hover:bg-green-500 cursor-pointer'>Login</button>
                    <a href="#" className="text-base hover:underline text-blue-500 m-2">Forgot Password</a>
                 </div>
            </form>
          </div>
       </div>
    </div>
  )
}

export default Login;