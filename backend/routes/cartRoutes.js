const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const auth = require("../middleware/auth"); // 👈 must be function

router.post("/", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        items: []
      });
    }

    cart.items.push(req.body.itemId);
    await cart.save();

    res.send("Item added to cart");
  } catch (err) {
    res.status(500).send("Error adding to cart");
  }
});

module.exports = router;
