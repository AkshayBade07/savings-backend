const express = require("express");
const router = express.Router();
const { createSplit, getSplits } = require("../controllers/splitController");

router.post("/create-split", createSplit);
router.get("/all-splits", getSplits);

module.exports = router;
