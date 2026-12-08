
const Stories = () => {
    const stories = [
  { name: "Your Story", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3EybxnNCWYMmPuvWlhI_9OKtuWm5JU-gKsxazTjEq5A&s=10", own: true },
  { name: "Neha", image: "https://i.pravatar.cc/150?img=45" },
  { name: "Rahul", image: "https://i.pravatar.cc/150?img=11" },
  { name: "Priya", image: "https://i.pravatar.cc/150?img=47" },
  { name: "Arjun", image: "https://i.pravatar.cc/150?img=13" },
  { name: "Sneha", image: "https://i.pravatar.cc/150?img=44" },
  { name: "Karan", image: "https://i.pravatar.cc/150?img=15" },
  { name: "Anil", image: "https://i.pravatar.cc/150?img=45" },
  { name: "Vamsi", image: "https://i.pravatar.cc/150?img=45" },
  { name: "Kiran", image: "https://i.pravatar.cc/150?img=45" },
  { name: "Dhanu", image: "https://i.pravatar.cc/150?img=45" },
];
  return (
    <div className="bg-white rounded-2xl border border-slate-100
      p-5 mb-6 overflow-hidden">

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-slate-800">Stories</h2>
        <button className="text-sm text-purple-600 font-semibold">
          Watch all
        </button>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.name}
            className="flex flex-col items-center gap-2 min-w-[65px] cursor-pointer">

            <div className={`w-[66px] h-[66px] rounded-full p-[3px]
              ${story.own
                ? "bg-slate-200"
                : "bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400"}`}>

              <div className="bg-white rounded-full p-[3px] w-full h-full">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            <span className="text-xs text-slate-600 truncate max-w-[70px]">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories