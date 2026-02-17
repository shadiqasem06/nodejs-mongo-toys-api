const express = require("express");
const router = express.Router();
const ToyModel = require("../models/toyModel");
const { auth } = require("./middlewares/auth");
const { toySchema } = require("../validation/toyValidation");

router.get("/", async (req, res) => {
  try {
    const skip = Number(req.query.skip) || 0;

    const data = await ToyModel.find({})
      .limit(10)
      .skip(skip)
      .sort({ _id: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const skip = Number(req.query.skip) || 0;
    const s = req.query.s || "";
    const searchReg = new RegExp(s, "i");

    const data = await ToyModel.find({
      $or: [{ name: searchReg }, { info: searchReg }]
    })
      .limit(10)
      .skip(skip)
      .sort({ _id: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.get("/category/:catname", async (req, res) => {
  try {
    const skip = Number(req.query.skip) || 0;
    const catname = req.params.catname;

    const data = await ToyModel.find({ category: catname })
      .limit(10)
      .skip(skip)
      .sort({ _id: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.get("/prices", async (req, res) => {
  try {
    const skip = Number(req.query.skip) || 0;
    const min = req.query.min !== undefined ? Number(req.query.min) : 0;
    const max = req.query.max !== undefined ? Number(req.query.max) : 999999999;

    const data = await ToyModel.find({ price: { $gte: min, $lte: max } })
      .limit(10)
      .skip(skip)
      .sort({ _id: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.get("/single/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const toy = await ToyModel.findById(id);
    if (!toy) return res.status(404).json({ msg: "Toy not found" });
    res.json(toy);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.get("/count", async (req, res) => {
  try {
    const count = await ToyModel.countDocuments({});
    res.json({ count });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { name, info, category, img_url, price } = req.body;

    const toy = new ToyModel({
      name,
      info,
      category,
      img_url: img_url || "",
      price,
      user_id: req.user._id
    });

    await toy.save();

    res.status(201).json(toy);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});


router.put("/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;

    const toy = await ToyModel.findById(id);
    if (!toy) return res.status(404).json({ msg: "Toy not found" });

   const isOwner = String(toy.user_id) === String(req.user._id);
if (!isOwner) {
  return res.status(403).json({ msg: "Not allowed" });
}


    const valid = toySchema.validate({ 
      name: req.body.name ?? toy.name,
      info: req.body.info ?? toy.info,
      category: req.body.category ?? toy.category,
      img_url: req.body.img_url ?? toy.img_url,
      price: req.body.price ?? toy.price
    });
    if (valid.error) {
      return res.status(400).json({ msg: valid.error.details[0].message });
    }

    toy.name = req.body.name ?? toy.name;
    toy.info = req.body.info ?? toy.info;
    toy.category = req.body.category ?? toy.category;
    toy.img_url = req.body.img_url ?? toy.img_url;
    toy.price = req.body.price ?? toy.price;

    await toy.save();
    res.json(toy);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;

    const toy = await ToyModel.findById(id);
    if (!toy) return res.status(404).json({ msg: "Toy not found" });

    const isOwner = String(toy.user_id) === String(req.user._id);
    if (!isOwner) return res.status(403).json({ msg: "Not allowed" });

    await ToyModel.deleteOne({ _id: id });
    res.json({ msg: "Toy deleted", id });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});


module.exports = router;
