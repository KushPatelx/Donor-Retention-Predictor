import pandas as pd
import psycopg2
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
import joblib

# Database connection configuration
DB_HOST = "localhost"
DB_NAME = "donation_db"
DB_USER = "postgres"
DB_PASS = "Kush@123"

def fetch_data_from_db():
    print("Fetching 100k records directly from PostgreSQL...")
    conn = psycopg2.connect(host=DB_HOST, database=DB_NAME, user=DB_USER, password=DB_PASS)
    query = "SELECT * FROM donor_records;"
    df = pd.read_sql_query(query, conn)
    conn.close()
    
    # Drop the ID column as it has no predictive value
    df = df.drop('id', axis=1)
    return df

def train_donor_model():
    df = fetch_data_from_db()
    
    # Separate Features (X) and Target (y)
    X = df.drop('will_donate_again', axis=1)
    y = df['will_donate_again']
    
    # Define Column Types
    numeric_features = ['total_amount_donated', 'age', 'years_in_operation']
    categorical_features = ['donor_type', 'city', 'frequency', 'donation_reason', 
                            'gender', 'income_range', 'profession', 'education', 'org_sector']
    boolean_features = ['requested_80g', 'is_csr_budget'] # Handled as categorical for simplicity

    # 1. Create Preprocessing Transformers
    # For numbers: Fill missing with 0 (since missing age means it's an org) and scale them
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value=0)),
        ('scaler', StandardScaler())
    ])

    # For text/booleans: Fill missing with 'Missing' and convert to One-Hot Vectors
    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value='Missing')),
        ('onehot', OneHotEncoder(handle_unknown='ignore'))
    ])

    # Combine transformers into a preprocessor
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features + boolean_features)
        ])

    # 2. Create the Boss-Level Pipeline (Preprocessor + Ensemble Model)
    # n_jobs=-1 uses all CPU cores for faster training on 100k rows
    model_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('classifier', RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1))
    ])
    
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training the Random Forest Pipeline (Preprocessing + Training)...")
    model_pipeline.fit(X_train, y_train)
    
    # Make predictions
    print("Evaluating model performance...")
    y_pred = model_pipeline.predict(X_test)
    
    # Calculate and display metrics
    print("\n--- Model Evaluation Results ---")
    print(f"Accuracy Score: {accuracy_score(y_test, y_pred) * 100:.2f}%\n")
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    # 3. Save the ENTIRE Pipeline
    model_filename = 'donor_retention_pipeline.pkl'
    joblib.dump(model_pipeline, model_filename)
    print(f"\nPipeline successfully saved as '{model_filename}'")

if __name__ == "__main__":
    train_donor_model()