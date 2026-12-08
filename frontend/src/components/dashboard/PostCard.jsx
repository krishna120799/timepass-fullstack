import { useState } from 'react'
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Pencil, Send, Trash2 } from 'lucide-react'

const PostCard = ({ post, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editForm, setEditForm] = useState({
    title: post.title ?? '',
    location: post.location ?? '',
    image: post.image ?? '',
    caption: Array.isArray(post.caption)
      ? post.caption.join(' ')
      : post.caption ?? '',
  })

  const handleEditChange = (event) => {
    const { name, value } = event.target
    setEditForm((current) => ({ ...current, [name]: value }))
  }

  const handleEditSubmit = async (event) => {
    event.preventDefault()
    setIsSaving(true)

    try {
      const updated = await onEdit(post, {
        ...editForm,
        caption: editForm.caption.split(/\s+/).filter(Boolean),
      })

      if (updated) setShowEditForm(false)
    } finally {
      setIsSaving(false)
    }
  }

  console.log(post);
  return (
    <article className="bg-white rounded-2xl border border-slate-100
      mb-6 overflow-hidden">

      {/* Post Header */}
      <div className="flex items-center justify-between p-4">

        <div className="flex items-center gap-3">
          <img
            src={post.user_profile}
            alt={post.name}
            className="w-11 h-11 rounded-full object-cover"
          />

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {post.username}
            </h3>
            <p className="text-xs text-slate-400">
              {post.location}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu((open) => !open)}
            className="text-slate-500 hover:text-purple-600"
            aria-label="Post options"
            aria-expanded={showMenu}
          >
            <MoreHorizontal size={23} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full z-10 mt-2 w-36 rounded-lg border border-slate-100 bg-white py-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  setShowEditForm(true)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  onDelete?.(post)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleEditSubmit}
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-xl font-bold text-slate-800">Edit Post</h2>
              <span className="text-sm font-semibold text-pink-600">Time Pass</span>
            </div>

            <div className="grid md:grid-cols-2">
              <div className="space-y-5 p-6">
                <label className="block text-sm font-semibold">
                  Post Title
                  <input
                    type="text"
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    placeholder="Enter post title"
                    required
                    className="mt-2 w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Location
                  <input
                    type="text"
                    name="location"
                    value={editForm.location}
                    onChange={handleEditChange}
                    placeholder="Enter location"
                    required
                    className="mt-2 w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Image URL
                  <input
                    type="url"
                    name="image"
                    value={editForm.image}
                    onChange={handleEditChange}
                    placeholder="Paste image URL"
                    required
                    className="mt-2 w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Caption / Hashtags
                  <textarea
                    name="caption"
                    rows={4}
                    value={editForm.caption}
                    onChange={handleEditChange}
                    placeholder="Write hashtags..."
                    className="mt-2 w-full resize-none rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <span className="mt-1 block text-xs text-gray-400">
                    Separate hashtags using spaces.
                  </span>
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowEditForm(false)}
                    disabled={isSaving}
                    className="flex-1 rounded-lg border py-3 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-50"
                  >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center bg-gray-50 p-6">
                <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-md">
                  <div className="flex items-center gap-3 p-4">
                    <img
                      src={post.user_profile}
                      alt={post.username}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{post.username}</p>
                      <p className="text-xs text-gray-500">
                        {editForm.location || 'Add location'}
                      </p>
                    </div>
                    <span className="ml-auto text-xl">•••</span>
                  </div>

                  <div className="aspect-square bg-gray-200">
                    {editForm.image ? (
                      <img
                        src={editForm.image}
                        alt="Post preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        Image preview
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="mb-3 flex gap-4 text-2xl">
                      <span>♡</span>
                      <span>◯</span>
                      <span>➤</span>
                      <span className="ml-auto">♡</span>
                    </div>
                    <p className="mb-2 text-sm font-semibold">{editForm.title}</p>
                    <p className="text-sm leading-6 text-gray-600">
                      {editForm.caption.split(/\s+/).filter(Boolean).map((tag, index) => (
                        <span key={`${tag}-${index}`} className="mr-1 text-blue-600">
                          {tag}
                        </span>
                      ))}
                    </p>
                    <p className="mt-3 text-xs text-gray-400">View all comments</p>
                    <p className="mt-2 text-[10px] uppercase text-gray-400">{post.time}</p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Post Image */}
      <div className="bg-slate-100">
        <img
          src={post.image}
          alt="Post"
          className="w-full aspect-square object-contain"
        />
      </div>

      {/* Post Actions */}
      <div className="p-4">

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <button className="text-slate-700 hover:text-pink-500 transition">
              <Heart size={24} />
            </button>

            <button className="text-slate-700 hover:text-purple-600">
              <MessageCircle size={24} />
            </button>

            <button className="text-slate-700 hover:text-purple-600">
              <Send size={23} />
            </button>
          </div>

          <button className="text-slate-700 hover:text-purple-600">
            <Bookmark size={23} />
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-bold text-slate-800 mb-2">
          {post.likes} likes
        </p>

        {/* Caption */}
        <p className="text-sm text-slate-700">
          <span className="font-bold mr-2">{post.username}</span>
          <span className="mr-2">{post.title}</span><br />
          {post.caption}
        </p>

        {/* Comments */}
        <button className="text-sm text-slate-400 mt-2">
          {post.comments}
        </button>

        <p className="text-[11px] text-slate-400 mt-3 uppercase">
          {post.time}
        </p>

        {/* Add Comment */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-100">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 text-sm outline-none bg-transparent"
          />

          <button className="text-sm font-semibold text-purple-600">
            Post
          </button>
        </div>
      </div>
    </article>
  )
}

export default PostCard