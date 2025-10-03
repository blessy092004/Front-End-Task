
export const getProfile = async (req, res) => {
  res.json(req.user);
};
export const updateProfile = async (req, res) => {
  try {
    const user = req.user;
    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
