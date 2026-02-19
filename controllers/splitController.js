const Split = require("../models/Split");

// Create Split
exports.createSplit = async (req, res) => {
  try {
    const { userId, totalAmount, scheme } = req.body;

    const needs = totalAmount * 0.5;
    const wants = totalAmount * 0.3;
    const savings = totalAmount * 0.2;

    const newSplit = new Split({
      userId,
      totalAmount,
      scheme,
      needs,
      wants,
      savings,
    });

    await newSplit.save();

    res.status(201).json(newSplit);
  } catch (error) {
    res.status(500).json({ message: "Error creating split" });
  }
};

// Get All Splits
exports.getSplits = async (req, res) => {
  try {
    const splits = await Split.find();
    res.status(200).json(splits);
  } catch (error) {
    res.status(500).json({ message: "Error fetching splits" });
  }
};
