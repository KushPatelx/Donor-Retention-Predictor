import psycopg2
import psycopg2.extras
import random
from faker import Faker

fake = Faker('en_IN')

DB_HOST = "localhost"
DB_NAME = "donation_db"
DB_USER = "postgres"
DB_PASS = "Kush@123" 

INCOME_RANGES = ["Not Earning", "Below 5 LPA", "5-12 LPA", ">12 LPA"]
CITIES_TIER_1 = ["Mulund", "Thane"]
CITIES_TIER_2 = ["Dombivli", "Kalyan"]
CITIES_TIER_3 = ["Ulhasnagar", "Ambernath", "Badlapur"]
CITIES_ALL = CITIES_TIER_1 + CITIES_TIER_2 + CITIES_TIER_3

PROFESSIONS = ["Student", "Salaried (Private)", "Salaried (Govt)", "Business/Self-Employed", "Retired", "Other / Unemployed"]
EDUCATION_LEVELS = ["Below SSC", "SSC", "HSC", "Graduate", "Masters", "Doctorate"]
DONATION_REASONS = ["Tax Saving", "Birthday/Anniversary", "Pure Charity", "Social Media Campaign", "Event", "In memory of a loved one"]
ORG_SECTORS = ["IT/Tech", "Real Estate/Construction", "Pharma/Healthcare", "Retail/Manufacturing", "Other"]

def generate_complex_target(donor_type, amount, freq, reason, city, income, age, requested_80g, is_csr, years_op, profession):
    prob = 0.25 
    
    if donor_type == "Individual":
        if requested_80g: 
            prob += 0.35
        if age and 25 <= age <= 50: 
            prob += 0.15
        if income == ">12 LPA" and reason == "Tax Saving": 
            prob += 0.20
        if freq == "Monthly": 
            prob += 0.30
        if reason in ["Birthday/Anniversary", "In memory of a loved one"]: 
            prob += 0.25
        if city in CITIES_TIER_1:
            prob += 0.10
        if reason in ["Event", "Social Media Campaign"] and freq == "One-time":
            prob -= 0.20
        if profession == "Other / Unemployed" and amount < 1000:
            prob -= 0.15
            
    else: 
        if is_csr: 
            prob += 0.40
        if years_op and years_op > 10: 
            prob += 0.20
        if amount > 50000: 
            prob += 0.15
        if reason == "Tax Saving": 
            prob += 0.25

    return 1 if random.random() < prob else 0

def create_massive_data():
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            database=DB_NAME,
            user=DB_USER,
            password=DB_PASS
        )
        cur = conn.cursor()
        
        print("Setting up table schema...")
        cur.execute("DROP TABLE IF EXISTS donor_records CASCADE;")
        
        create_table_query = """
        CREATE TABLE donor_records (
            id SERIAL PRIMARY KEY,
            donor_type VARCHAR(50),
            city VARCHAR(100),
            frequency VARCHAR(50),
            donation_reason VARCHAR(100),
            total_amount_donated NUMERIC,
            age INT NULL,
            gender VARCHAR(20) NULL,
            income_range VARCHAR(50) NULL,
            profession VARCHAR(100) NULL,
            education VARCHAR(50) NULL,
            requested_80g BOOLEAN NULL,
            org_sector VARCHAR(100) NULL,
            years_in_operation INT NULL,
            is_csr_budget BOOLEAN NULL,
            will_donate_again INT
        );
        """
        cur.execute(create_table_query)
        conn.commit()
        
        print("Generating 100,000 records. This might take a minute...")
        
        records = []
        for _ in range(100000):
            donor_type = "Organization" if random.random() < 0.15 else "Individual"
            city = random.choice(CITIES_ALL)
            freq = random.choices(["One-time", "Monthly", "Yearly"], weights=[0.6, 0.2, 0.2])[0]
            reason = random.choice(DONATION_REASONS)
            
            age = gender = income = profession = education = requested_80g = None
            org_sector = years_op = is_csr = None
            
            if donor_type == "Individual":
                age = random.randint(18, 80)
                gender = random.choice(["Male", "Female"])
                income = random.choice(INCOME_RANGES)
                profession = random.choice(PROFESSIONS)
                education = random.choice(EDUCATION_LEVELS)
                requested_80g = True if random.random() < 0.4 else False
                
                amount = random.randint(500, 10000)
                if income == ">12 LPA": 
                    amount *= random.randint(2, 5)
                if profession == "Student" or income == "Not Earning": 
                    amount = random.randint(100, 1000)
                
            else:
                org_sector = random.choice(ORG_SECTORS)
                years_op = random.randint(1, 50)
                is_csr = True if random.random() < 0.6 else False
                
                amount = random.randint(10000, 500000)
                if is_csr: 
                    amount *= random.randint(2, 4)

            target = generate_complex_target(donor_type, amount, freq, reason, city, income, age, requested_80g, is_csr, years_op, profession)
            
            records.append((
                donor_type, city, freq, reason, amount,
                age, gender, income, profession, education, requested_80g,
                org_sector, years_op, is_csr,
                target
            ))
            
        print("Inserting records into database...")
        insert_query = """
            INSERT INTO donor_records 
            (donor_type, city, frequency, donation_reason, total_amount_donated, 
            age, gender, income_range, profession, education, requested_80g, 
            org_sector, years_in_operation, is_csr_budget, will_donate_again)
            VALUES %s
        """
        psycopg2.extras.execute_values(cur, insert_query, records, page_size=10000)
        
        conn.commit()
        cur.close()
        conn.close()
        print("BOOM! Successfully generated and inserted 100,000 records!")
        
    except Exception as e:
        print(f"Database error: {e}")

if __name__ == "__main__":
    create_massive_data()