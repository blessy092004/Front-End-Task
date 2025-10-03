import Post from "../models/Post.js";

// @desc Get all posts of a user
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user._id });
    res.json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err.message);
    res.status(500).json({ message: "Server error while fetching posts" });
  }
};

// @desc Create post
export const createPost = async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const post = new Post({ title, body, user: req.user._id });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error("Error creating post:", err.message);
    res.status(500).json({ message: "Server error while creating post" });
  }
};

// @desc Update post
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.title = req.body.title || post.title;
    post.body = req.body.body || post.body;

    await post.save();
    res.json(post);
  } catch (err) {
    console.error("Error updating post:", err.message);
    res.status(500).json({ message: "Server error while updating post" });
  }
};

// @desc Delete post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    await post.deleteOne(); // ✅ modern way instead of .remove()
    res.json({ message: "Post deleted" });
  } catch (err) {
    console.error("Error deleting post:", err.message);
    res.status(500).json({ message: "Server error while deleting post" });
  }
};
