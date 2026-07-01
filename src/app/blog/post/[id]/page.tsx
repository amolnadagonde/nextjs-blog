import { posts } from "@/app/lib/placeholder-data";

function PostPage({ params }: { params: { id: string } }) {
  const post = posts.find((post) => post.id === params.id);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <p>{post.date}</p>
    </div>
  );
}

export default PostPage;
