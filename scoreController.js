import Score from "../models/Score.js";

export const saveScore = async (req, res) => {
  try {
    const { userId, wpm, accuracy, rawWpm, time } = req.body;

    const score = await Score.create({
      userId,
      wpm,
      accuracy,
      rawWpm,
      time
    });

    res.status(201).json({ msg: "Score saved", score });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getUserScores = async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(scores);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const leaderboard = async (req, res) => {
  try {
    const topScores = await Score.find()
      .sort({ wpm: -1 })
      .limit(20)
      .populate("userId", "username");

    res.json(topScores);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
