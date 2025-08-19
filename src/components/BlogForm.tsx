import { useState } from 'react';

type BlogFormProps = {
  onAddPost: (post: { title: string; content: string; author: string }) => void;
};

export default function BlogForm({ onAddPost }: BlogFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !author) return;
    onAddPost({ title, content, author });
    setTitle('');
    setContent('');
    setAuthor('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2em' }}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        style={{ display: 'block', marginBottom: '0.5em', width: '100%' }}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
        required
        style={{ display: 'block', marginBottom: '0.5em', width: '100%' }}
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
        required
        style={{ display: 'block', marginBottom: '0.5em', width: '100%' }}
      />
      <button type="submit">Add Post</button>
    </form>
  );
}
