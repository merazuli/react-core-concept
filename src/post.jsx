export default function Post({ post }) {
    console.log(post)
    return (
        <div className="card">
            <h2>Title: {post.title}</h2>
            <p>Post Name:{post.body}</p>
        </div>
    )
}