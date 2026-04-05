from flask import Flask, request, jsonify
from textblob import TextBlob
from flask_cors import CORS   # 👈 add this

app = Flask(__name__)
CORS(app)   # 👈 add this

@app.route('/')
def home():
    return "Backend is running 😎"

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    reviews = data['reviews']

    features = ["battery", "camera", "display", "performance"]

    results = []

    for review in reviews:
        blob = TextBlob(review)
        polarity = blob.sentiment.polarity

        if polarity > 0:
            overall = "Positive"
        elif polarity < 0:
            overall = "Negative"
        else:
            overall = "Neutral"

        # 🔥 Feature-based sentiment
        feature_sentiments = {}

        for feature in features:
            if feature in review.lower():
                feature_sentiments[feature] = overall

        results.append({
            "review": review,
            "sentiment": overall,
            "features": feature_sentiments
        })

    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True)