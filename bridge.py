import serial
import json
import firebase_admin
from firebase_admin import credentials, db
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://smartbridge-7c880-default-rtdb.asia-southeast1.firebasedatabase.app/'
})
ref = db.reference("bridge")
arduino = serial.Serial('COM5', 9600)
print("System Started...")
while True:
    try:
        line = arduino.readline().decode(errors='ignore').strip()
        print("Raw:", line)

        if "{" in line and "}" in line:
            json_data = line[line.find("{"):line.find("}")+1]

            data = json.loads(json_data)

            print("Parsed:", data)

            ref.set({
                "temperature": float(data.get("temperature", 0)),
                "distance": float(data.get("distance", 0)),
                "vibration": int(data.get("vibration", 0)),
                "status": data.get("status", "SAFE")
            })

            print("Uploaded to Firebase\n")

        else:
            print("Ignored\n")

    except Exception as e:
        print("Error:", e)