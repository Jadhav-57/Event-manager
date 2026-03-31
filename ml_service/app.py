from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
CORS(app)

# 🔹 Recommendation API
@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json

    user = np.array(data['user']).reshape(1, -1)
    events = np.array(data['events'])

    scores = cosine_similarity(user, events)[0]
    top_indices = scores.argsort()[-3:][::-1]

    return jsonify({
        "recommended_indices": top_indices.tolist()
    })


# 🔹 Sentiment API
@app.route('/sentiment', methods=['POST'])
def sentiment():
    text = request.json['text'].lower()

    if "good" in text or "excellent" in text:
        result = "Positive"
    elif "bad" in text or "poor" in text:
        result = "Negative"
    else:
        result = "Neutral"

    return jsonify({"sentiment": result})


if __name__ == '__main__':
    app.run(port=5000)