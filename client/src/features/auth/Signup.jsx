import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
const Signup = () => {
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[role,setRole]=useState('user')
    const[password,setPassword]=useState('')
    const[status,setStatus]=useState('active')

    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const payload = {name,email,role,password,status}
            const response = await axios.post('http://localhost:3000/api/auth/signup',payload)
            console.log(response.data.data)
            alert("User registered Successfully")
        }catch(err){
            console.error(err)
        }
    }
  return (
    <div className='flex justify-center items-center flex-col shadow-2xl min-h-screen'>
    <div className=' flex flex-col border:none rounded-lg shadow-2xl p-6 w-full max-w-md'>
        <h1 className='p-0.5 text-3xl text-center'>User Signup Form</h1>
        <div>
            <form  className='text-2xl' action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name" className='m-0.5'>Name</label>
                    <input 
                    className='shadow appearance-none text-2xl m-0.5 py-2 px-3 focus:outline-none focus:shadow-outline leading-tight text-gray-700 w-full border rounded-md'
                    type="text" 
                    id='name' 
                    name='name' 
                    value={name} 
                    onChange={(e)=>setName(e.target.value)}
                    placeholder='Enter your Name' required />
                </div>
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
                    <label htmlFor="role">Role</label>
                    <select 
                    className='shadow appearance-none text-2xl py-2 px-3 focus:outline-none focus:shadow-outline leading-tight text-gray-700 w-full border rounded-md'
                    name="role" 
                    id="role"   
                    value={role} 
                    onChange={(e)=>setRole(e.target.value)}required>
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                        <option value="librarian">librarian</option>
                    </select>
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
                <div>
                    <label htmlFor="status">Status</label>
                    <select
                    className='shadow appearance-none text-2xl py-2 px-3 focus:outline-none focus:shadow-outline leading-tight text-gray-700 w-full border rounded-md'
                    name="status" 
                    id="status"  
                    value={status} 
                    onChange={(e)=>setStatus(e.target.value)}required>
                        <option value="active">active</option>
                        <option value="inactive">inactive</option>
                        <option value="suspend">suspend</option>
                         <option value="pending">Pending</option>
                    </select>
                    </div>
                 <button type='submit' className='bg-blue-500 text-white py-2 px-4 m-2 rounded focus:outline-none focus:shadow-outline hover:bg-green-500 cursor-pointer'>Signup</button>
            </form>
            <a href="/login">Create An Account
            <Link to="/login" className='p-2 text-blue-500 underline'>Login</Link></a>
          </div>
       </div>
    </div>
    
  )
  
}

export default Signup;