import RightSidebar from "../RightSidebar";
import Stories from "../Stories";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import PostCard from "../PostCard";
import { toast } from "react-toastify";
import { useOutletContext } from "react-router-dom";

const DashBoardHome = () => {
    const currentUser = useOutletContext();
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
    const [posts, setPosts] = useState([]);
    const fetchAllPost = async () => {
        const { data } = await axios.get("https://timepass-fullstack-8qxu.vercel.app/posts/allpost", {
            headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(data.userPost.reverse());
    };

    const handleEditPost = async (post, updatedPost) => {
        try {
            const { data } = await axios.put(
                `https://timepass-fullstack-8qxu.vercel.app/posts/updatepost/${post.id}`,
                updatedPost,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            // setPosts((currentPosts) =>
            //     currentPosts.map((currentPost) =>
            //         currentPost.id === post.id ? data.updatePost : currentPost
            //     )
            // );
            fetchAllPost()
            toast.success(data.message, { position: "top-center" });
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update post", {
                position: "top-center",
            });
            return false;
        }
    };

    const handleDeletePost = async (post) => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;

        try {
            const { data } = await axios.delete(
                `https://timepass-fullstack-8qxu.vercel.app/posts/deletepost/${post.id}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            // setPosts((currentPosts) =>
            //     currentPosts.filter((currentPost) => currentPost.id !== post.id)
            // );
            fetchAllPost()
            toast.success(data.message, { position: "top-center" });
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete post", {
                position: "top-center",
            });
        }
    };

    useEffect(() => {
        fetchAllPost();
    }, []);
    return (
        <>
            {/* Main Content */}
            <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8">
                <div className="max-w-[1250px] mx-auto flex gap-8 ">
                    {/* Feed */}
                    <section className="w-full max-w-[820px] mx-auto xl:mx-0 ">
                        {/* Welcome */}
                        <div className="mb-7">
                            <h1 className="text-2xl font-bold text-slate-900">
                                Welcome to TimePass 👋
                            </h1>

                            <p className="text-sm text-slate-500 mt-1">
                                See what's happening in your community today.
                            </p>
                        </div>

                        {/* Stories */}
                        <Stories />

                        {/* Feed Header */}
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-slate-800">Your Feed</h2>

                            <button className="text-sm font-semibold text-purple-600">
                                For you ▼
                            </button>
                        </div>

                        {/* Posts */}
                        {posts.map((post) => (
                            <PostCard
                                key={post.id}
                                post={post}
                                onEdit={handleEditPost}
                                onDelete={handleDeletePost}
                            />
                        ))}

                        <div className="text-center py-8">
                            <p className="text-sm text-slate-400">You're all caught up! 💜</p>
                        </div>
                    </section>

                    {/* Right Sidebar */}
                    <RightSidebar currentUser={currentUser} />
                </div>
            </main>
        </>
    );
};

export default DashBoardHome;