import React, { useState } from 'react';

const App = () => {
  // State for the list of all blog posts
  const [posts, setPosts] = useState([]);

  // State for the new post form inputs
  const [newPost, setNewPost] = useState({ title: '', content: '' });

  // Function to handle changes in the form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPost({ ...newPost, [name]: value });
  };

  // Function to handle form submission and add a new post
  const handleAddPost = (e) => {
    e.preventDefault();
    if (newPost.title.trim() === '' || newPost.content.trim() === '') {
      return; // Prevent adding empty posts
    }
    const id = Date.now(); // Simple unique ID for the post
    setPosts([...posts, { id, ...newPost }]);
    setNewPost({ title: '', content: '' }); // Reset the form
  };

  // Function to delete a post
  const handleDeletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <header className="bg-white shadow-md p-6 md:p-8">
        <div className="container mx-auto">
          <h1 className="text-4xl font-extrabold text-blue-600">My Blog</h1>
        </div>
      </header>

      <main className="container mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Post Creation Form */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-200 h-fit">
          <h2 className="text-2xl font-bold mb-4">Create a New Post</h2>
          <form onSubmit={handleAddPost} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Post Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={newPost.title}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Title"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                Post Content
              </label>
              <textarea
                id="content"
                name="content"
                value={newPost.content}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40 resize-y transition-colors"
                placeholder="Write your post here..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md active:scale-95"
            >
              Add Post
            </button>
          </form>
        </div>

        {/* Display Blog Posts */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Recent Posts</h2>
          {posts.length === 0 ? (
            <div className="text-center text-gray-500 italic p-8 bg-white rounded-xl shadow-lg">
              No posts yet. Create your first post!
            </div>
          ) : (
            <div className="space-y-6">
              {posts.slice().reverse().map(post => (
                <div key={post.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{post.title}</h3>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      aria-label="Delete post"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clipRule="evenodd"></path>
                      </svg>
                    </button>
                  </div>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
