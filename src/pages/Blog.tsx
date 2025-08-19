import { useState } from 'react';
import BlogPost from '../components/BlogPost';
import BlogForm from '../components/BlogForm';

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
};

const initialPosts: Post[] = [
  {
    id: 1,
    title: "Welcome to My Blog",
    content: "This is the first post on my new blog app!",
    author: "Josh",
    date: "2024-06-01"
  },
  {
    id: 2,
    title: "React Vite Rocks",
    content: "Building apps with React and Vite is super fast and fun.",
    author: "Josh",
    date: "2024-06-02"
  }
];

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (post: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...post,
      id: posts.length + 1,
      date: new Date().toISOString().slice(0, 10)
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div>
      <h1>Blog</h1>
      <BlogForm onAddPost={addPost} />
      {posts.map(post => (
        <BlogPost key={post.id} post={post} />
      ))}
    </div>
  );
}
