import { posts } from "@/app/lib/placeholder-data";
import Post from "@/app/ui/components/posts/Post";

function PostsPage() {
  return (
    <div>
      <h1>Posts</h1>
      <p>Welcome to the posts page!</p>
      <ul>
        {posts.map((post) => (
          <Post key={post.id} {...post} />
        ))}
      </ul>
    </div>
  );
}

export default PostsPage;
