import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/actions/postActions";
import PostDetails from "./PostDetails";
import { Link } from "react-router-dom";

function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(state => state.posts.posts);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  const categories = ["All", ...new Set(posts.map(p => p.category).filter(Boolean))];

  let filtered = category && category !== "All"
    ? posts.filter(p => p.category === category)
    : [...posts];

  if (sort === "latest")  filtered = [...filtered].sort((a,b) => new Date(b.date) - new Date(a.date));
  if (sort === "oldest")  filtered = [...filtered].sort((a,b) => new Date(a.date) - new Date(b.date));
  if (sort === "popular") filtered = [...filtered].sort((a,b) => (b.likes||0) - (a.likes||0));

  return (
    <>
      <div className="blog-hero">
        <h1>The Best Blogs on the <em>Internet</em></h1>
        <p>Discover expert tips on blogging, SEO, growth strategies, and turning your passion into income.</p>
        <Link to="/add" className="btn-submit" style={{ textDecoration:"none" }}>
          <i className="fas fa-pen me-2"></i>Write a Post
        </Link>
      </div>

      <div className="filters-bar">
        <div className="filters-inner">
          <span className="filter-label">Filter</span>
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`filter-pill ${(category === cat || (cat === "All" && !category)) ? "active" : ""}`}
              onClick={() => setCategory(cat === "All" ? "" : cat)}
            >
              {cat}
            </button>
          ))}
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:"0.5rem" }}>
            <span className="filter-label">Sort</span>
            <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="">Default</option>
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>
      </div>

      <div className="posts-header">
        <h2>All Posts</h2>
        <span className="posts-count">{filtered.length} articles</span>
      </div>

      <div className="posts-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-newspaper"></i>
            <h3>No posts found</h3>
            <p>Try a different filter or <Link to="/add">write the first post</Link>.</p>
          </div>
        ) : (
          filtered.map(post => <PostDetails key={post.id} post={post} />)
        )}
      </div>
    </>
  );
}

export default PostList;