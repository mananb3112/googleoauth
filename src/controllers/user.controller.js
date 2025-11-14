exports.updateBusinessDetails = async (req, res) => {
  try {
    const {
      businessName,
      ownerName,
      category,
      address,
      pincode,
      city,
      language,
      currency,
      gstin,
    } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        businessName,
        ownerName,
        category,
        address,
        pincode,
        city,
        language,
        currency,
        gstin,
        isBusinessCompleted: true,
      },
      { new: true }
    );

    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

