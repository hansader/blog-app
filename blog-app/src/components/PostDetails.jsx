import { useState } from "react";
import { useDispatch } from "react-redux";
import { deletePost, updatePost } from "../redux/actions/postActions";

const FALLBACK = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80";

function PostDetails({ post }) {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [description, setDescription] = useState(post.description);

  const handleDelete = () => {
    if (window.confirm("Delete this post?")) {
      dispatch(deletePost(post.id));
    }
  };

  const handleUpdate = () => {
    if (!title.trim() || !description.trim()) {
      alert("Title and description are required.");
      return;
    }
    dispatch(updatePost(post.id, { ...post, title, description }));
    setEdit(false);
  };

  return (
    <div className="post-card">
      {!edit && (
        <div className="card-img-wrap">
          <img
            src={post.image || FALLBACK}
            alt={post.title}
            onError={e => { e.target.src = FALLBACK; }}
          />
          {post.category && <span className="card-category">{post.category}</span>}
        </div>
      )}

      <div className="card-body">
        {edit ? (
          <div className="edit-mode-form">
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
            <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
            <div style={{ display:"flex", gap:"0.5rem" }}>
              <button className="btn-save" onClick={handleUpdate}>
                <i className="fas fa-check me-1"></i> Save
              </button>
              <button className="btn-cancel-edit" onClick={() => setEdit(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <div className="card-meta">
              <span><i className="fas fa-user-circle"></i> {post.author || "admin"}</span>
              <span className="dot"></span>
              <span>{post.date}</span>
            </div>
            <h5>{post.title}</h5>
            <p>{post.description}</p>
            <div className="card-footer-bar">
              <span className="like-count">
                <i className="fas fa-heart" style={{ color:"#e88" }}></i> {post.likes || 0}
              </span>
              <div className="card-actions">
                <button className="btn-edit" onClick={() => setEdit(true)}>
                  <i className="fas fa-pen me-1"></i>Edit
                </button>
                <button className="btn-delete" onClick={handleDelete}>
                  <i className="fas fa-trash me-1"></i>Delete
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PostDetails;