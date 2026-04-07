from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np  # <-- Yeh naya add karna hai

app = Flask(__name__)
CORS(app) 

try:
    model_pipeline = joblib.load('donor_retention_pipeline.pkl')
    print("Boss-Level Model Pipeline loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")

@app.route('/predict', methods=['POST'])
def predict_donor():
    try:
        data = request.get_json()
        input_df = pd.DataFrame([data])
        
        # --- THE BOSS-LEVEL FIX ---
        # 1. JSON 'null' ko explicit numpy 'NaN' mein convert karo 
        # Taaki humara SimpleImputer usko detect karke fill kar sake.
        input_df.replace([None], [np.nan], inplace=True)
        
        # 2. Numeric columns ko explicitly Float type do.
        # Varna agar 'age' null aaya, toh Pandas usko string (object) maan lega.
        numeric_features = ['total_amount_donated', 'age', 'years_in_operation']
        for col in numeric_features:
            if col in input_df.columns:
                input_df[col] = pd.to_numeric(input_df[col], errors='coerce')
        # --------------------------
        
        # Ab pipeline apna jaadu dikhayegi bina crash hue
        prediction = model_pipeline.predict(input_df)
        result = int(prediction[0])
        
        return jsonify({
            "success": True,
            "will_donate_again": result,
            "message": "High chance of retention. Send targeted campaign!" if result == 1 else "Low chance of retention. Standard follow-up."
        })

    except Exception as e:
        # Terminal pe exact error print karne ke liye taaki next time debug easy ho
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)