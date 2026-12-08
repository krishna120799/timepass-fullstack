import { TrendingUp } from 'lucide-react'

const RightSidebar = ({ currentUser }) => {
    const suggestions = [
  { name: "Ananya Singh", username: "ananya_singh", image: "https://i.pravatar.cc/150?img=45" },
  { name: "Vikram Reddy", username: "vikram_22", image: "https://i.pravatar.cc/150?img=14" },
  { name: "Sneha Verma", username: "sneha_v", image: "https://i.pravatar.cc/150?img=44" },
  { name: "Karan Mehta", username: "karan_mehta", image: "https://i.pravatar.cc/150?img=15" },
];

  return (
    <aside className="hidden xl:block w-80 shrink-0">

      {/* User Profile */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <img
            src={currentUser?.profile_url || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"}
            alt="Your profile"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {currentUser?.username || "Loading profile..."}
            </h3>
            <p className="text-xs text-slate-400">
              Welcome to TimePass
            </p>
          </div>
        </div>

        <button className="text-xs text-purple-600 font-bold">
          Switch
        </button>
      </div>

      {/* Suggestions */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6">

        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-slate-800 text-sm">
            Suggested for you
          </h3>

          <button className="text-xs font-semibold text-purple-600">
            See all
          </button>
        </div>

        <div className="space-y-5">
          {suggestions.map((user) => (
            <div key={user.username}
              className="flex items-center justify-between">

              <div className="flex items-center gap-3">
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div>
                  <h4 className="text-xs font-bold text-slate-800">
                    {user.username}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Suggested for you
                  </p>
                </div>
              </div>

              <button className="text-xs text-purple-600 font-bold">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={19} className="text-purple-600" />
          <h3 className="font-bold text-slate-800 text-sm">
            Trending topics
          </h3>
        </div>

        {[
          "#TimePassCommunity",
          "#TravelDiaries",
          "#GoodVibesOnly",
          "#Photography",
          "#FriendshipGoals",
        ].map((tag, index) => (
          <div key={tag} className="mb-4 last:mb-0">
            <p className="text-sm font-semibold text-slate-700">
              {tag}
            </p>
            <p className="text-xs text-slate-400">
              {1200 - index * 150} posts
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400 leading-6">
        About · Help · Privacy · Terms · Locations
        <br />
        © 2026 TIMEPASS
      </p>
    </aside>

  )
}

export default RightSidebar