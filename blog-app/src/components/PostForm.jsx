import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPost } from "../redux/actions/postActions";

const CATEGORIES = ["Tech","Growth","Writing","SEO","Monetization","Tools","Design","Lifestyle"];

function PostForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Title and Description are required.");
      return;
    }
    setLoading(true);
    await dispatch(addPost({
      title, description, category, image,
      date: new Date().toLocaleDateString("en-CA"),
    }));
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="post-form-wrap">
      <div className="post-form-card">
        <h2>Write a New Post</h2>
        <p className="form-subtitle">Share your ideas with the world</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Post Title *</label>
            <input type="text" placeholder="Enter an engaging title..." value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea placeholder="Write your post content here..." value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">Select a category...</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Cover Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {imagePreview && (
              <div className="form-image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>
          <div style={{ display:"flex", gap:"1rem", alignItems:"center" }}>
            <button className="btn-submit" type="submit" disabled={loading}>
              {loading
                ? <><i className="fas fa-spinner fa-spin me-2"></i>Publishing...</>
                : <><i className="fas fa-paper-plane me-2"></i>Publish Post</>
              }
            </button>
            <button type="button" onClick={() => navigate("/")}
              style={{ background:"none", border:"none", color:"#999", cursor:"pointer", fontSize:"0.9rem" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostForm;