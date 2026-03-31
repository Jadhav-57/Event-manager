const axios = require("axios");

const ML_URL = "http://127.0.0.1:5000";

// 🔹 Recommendation
exports.getRecommendations = async (user, events) => {
  try {
    const res = await axios.post(`${ML_URL}/recommend`, {
      user,
      events
    });
    return res.data;
  } catch (err) {
    console.error("ML Error:", err.message);
    return null;
  }
};

// 🔹 Sentiment
exports.getSentiment = async (text) => {
  try {
    const res = await axios.post(`${ML_URL}/sentiment`, {
      text
    });
    return res.data.sentiment;
  } catch (err) {
    console.error("ML Error:", err.message);
    return "Neutral";
  }
};