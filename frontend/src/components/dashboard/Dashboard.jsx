import { Heart, Home, MessageCircle, PlusSquare, Search, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import Sidebar from './Sidebar'

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null)
  const token = JSON.parse(localStorage.getItem("JWT_TOKEN"))

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const { data } = await axios.get("https://timepass-fullstack-8qxu.vercel.app/v1/verify", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setCurrentUser(data.user)
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load profile", {
          position: "top-center",
        })
      }
    }

    if (token) fetchCurrentUser()
  }, [token])

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Desktop Sidebar */}
      <Sidebar/>

      {/* Top Navbar */}
      <header className="lg:ml-64 bg-white border-b border-slate-100
        sticky top-0 z-20">

        <div className="max-w-[1400px] mx-auto px-5 lg:px-8
          h-[72px] flex items-center justify-between">

          <Link to="/" className="lg:hidden text-2xl font-bold">
            Time<span className="text-pink-500">Pass</span>
          </Link>

          <div className="hidden sm:flex items-center gap-3
            bg-slate-100 rounded-xl px-4 py-3 w-72">
            <Search size={19} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search people, posts..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">

            <button className="relative p-2 text-slate-600">
              <Heart size={22} />
              <span className="absolute top-1 right-1 w-2 h-2
                bg-pink-500 rounded-full" />
            </button>

            <img
              src={currentUser?.profile_url || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"}
              alt={currentUser ? `${currentUser.username}'s profile` : "Profile"}
              className="w-9 h-9 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>

      <Outlet context={currentUser} />

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30
        bg-white border-t border-slate-100 px-5 py-3
        flex items-center justify-around">

        <button className="text-purple-600">
          <Home size={23} />
        </button>

        <button className="text-slate-500">
          <Search size={23} />
        </button>

        <button className="text-slate-500">
          <PlusSquare size={23} />
        </button>

        <button className="text-slate-500">
          <MessageCircle size={23} />
        </button>

        <button className="text-slate-500">
          <User size={23} />
        </button>
      </nav>

    </div>
  )
}

export default Dashboard