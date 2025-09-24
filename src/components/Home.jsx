import { Link } from "react-router-dom"

const Home = () => (
    <div className="flex flex-col items-center justify-end h-screen">
    
        <Link to ="/users">
        <button className="bg-blue-500 text-white px-4 py-2 rounded mb-10 cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500">Get Started</button>
        </Link>

    </div>

)
export default Home