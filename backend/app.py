from flask import Flask, request, jsonify
from flask_cors import CORS
from detector import analyze_image, analyze_video
import os

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/detect", methods=["POST"])
def detect():
    file = request.files["file"]
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    if file.filename.endswith((".mp4", ".avi", ".mov")):
        result = analyze_video(filepath)
    else:
        result = analyze_image(filepath)

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)