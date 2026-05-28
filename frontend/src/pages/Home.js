import { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  const [posts, setPosts] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5001/api/posts"
      );

      setPosts(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5001/api/posts/${id}`,
        {
          headers:{
            Authorization: token,
          },
        }
      );

      fetchPosts();

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-slate-950 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-cyan-400 mb-10">
          Latest Blogs
        </h1>

        {posts.length === 0 ? (

          <div className="bg-slate-800 p-10 rounded-2xl text-center">

            <h2 className="text-2xl">
              No Blogs Yet 🚀
            </h2>

            <p className="text-gray-400 mt-3">
              Create your first blog post
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {posts.map((post) => (

              <div
                key={post._id}
                className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800 hover:scale-105 transition duration-300"
              >

                <h2 className="text-2xl font-bold text-white">
                  {post.title}
                </h2>

                <p className="text-gray-400 mt-4">
                  {post.content}
                </p>

                <div className="mt-6 flex justify-between items-center">

                  <span className="text-cyan-400">
                    {post.author}
                  </span>

                  <button
                    onClick={() =>
                      deletePost(post._id)
                    }
                    className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Home;