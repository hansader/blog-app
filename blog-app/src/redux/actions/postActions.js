import axios from "axios";

const API = "http://localhost:3001/posts";

export const fetchPosts = () => async (dispatch) => {
  try {
    const res = await axios.get(API);
    dispatch({ type: "FETCH_POSTS", payload: res.data });
  } catch (error) {
    console.error("Fetch posts error:", error);
  }
};

export const addPost = (post) => async (dispatch) => {
  try {
    const newPost = {
      id: Date.now().toString(),
      ...post,
      likes: 0,
      author: "admin",
    };
    const res = await axios.post(API, newPost); // ✅ Fixed: was localhost:5000
    dispatch({ type: "ADD_POST", payload: res.data });
  } catch (error) {
    console.error("Add post error:", error);
  }
};

export const updatePost = (id, post) => async (dispatch) => {
  try {
    const res = await axios.put(`${API}/${id}`, post);
    dispatch({ type: "UPDATE_POST", payload: res.data });
  } catch (error) {
    console.error("Update post error:", error);
  }
};

export const deletePost = (id) => async (dispatch) => {
  try {
    await axios.delete(`${API}/${id}`);
    dispatch({ type: "DELETE_POST", payload: id });
  } catch (error) {
    console.error("Delete post error:", error);
  }
};