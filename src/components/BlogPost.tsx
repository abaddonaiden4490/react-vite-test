type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
};

export default function BlogPost({ post }: { post: Post }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "1em 0", padding: "1em" }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <small>
        By {post.author} on {post.date}
      </small>
    </div>
  );
}
