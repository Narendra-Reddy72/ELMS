import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='flex bg-black text-white p-4'>
        <ul className='flex m-2'>
            <li>
                <Link to="/signup" className='p-2 font-medium'>Signup</Link>
            </li>
            <li>
                <Link to="/login"className='p-2 font-medium'>Login</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar