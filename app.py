from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os

app = Flask(__name__)
CORS(app) # Allow frontend to communicate with backend

# Model file paths
MODEL_PATH = 'rf_model.pkl'
SCALER_PATH = 'scaler.pkl'
ENCODER_PATH = 'label_encoder.pkl'

# Load models if they exist
try:
    with open(MODEL_PATH, 'rb') as f:
        rf_model = pickle.load(f)
    print("✅ Model loaded successfully.")
except FileNotFoundError:
    rf_model = None
    print("⚠️ Warning: rf_model.pkl not found. Please export it from your notebook.")

try:
    with open(SCALER_PATH, 'rb') as f:
        scaler = pickle.load(f)
    print("✅ Scaler loaded successfully.")
except FileNotFoundError:
    scaler = None
    print("⚠️ Warning: scaler.pkl not found.")

try:
    with open(ENCODER_PATH, 'rb') as f:
        label_encoder = pickle.load(f)
    print("✅ Label Encoder loaded successfully.")
except FileNotFoundError:
    label_encoder = None
    print("⚠️ Warning: label_encoder.pkl not found.")


@app.route('/predict', methods=['POST'])
def predict():
    if not rf_model or not scaler or not label_encoder:
        return jsonify({'error': 'Machine learning models are not loaded. Please ensure the .pkl files are in the directory.'}), 500

    try:
        data = request.json
        print("Received data:", data)

        # Extract features in the correct order
        N = float(data.get('N', 0))
        P = float(data.get('P', 0))
        K = float(data.get('K', 0))
        temp = float(data.get('temperature', 0))
        humidity = float(data.get('humidity', 0))
        ph = float(data.get('ph', 0))
        rainfall = float(data.get('rainfall', 0))

        # Create input array
        input_data = np.array([[N, P, K, temp, humidity, ph, rainfall]])

        # Apply scaling
        input_scaled = scaler.transform(input_data)

        # Predict
        prediction = rf_model.predict(input_scaled)

        # Decode label
        crop = label_encoder.inverse_transform(prediction)[0]

        return jsonify({'prediction': str(crop)})
    
    except Exception as e:
        print("Error during prediction:", repr(e))
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting Flask API Server on http://127.0.0.1:5000")
    app.run(host='127.0.0.1', port=5000, debug=True)
