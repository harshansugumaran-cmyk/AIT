import os
import json
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['SECRET_KEY'] = 'ait_campusstock_super_secret_jwt_key_2026'

# Mock Database Store for demonstration API endpoints
INVENTORY_DB = [
    {
        "id": "AIT-CSE-1001",
        "name": "NVIDIA RTX 4090 GPU Workstation Rig",
        "category": "IT Hardware & Computing",
        "department": "CSE",
        "serialNo": "SN-NV-90412",
        "quantity": 15,
        "available": 12,
        "location": "Block A, CSE AI Lab 2",
        "status": "Available",
        "lastUpdated": "2026-07-28"
    },
    {
        "id": "AIT-AIDS-1002",
        "name": "Raspberry Pi 4 Model B (8GB RAM) Lab Kit",
        "category": "Laboratory Equipment",
        "department": "AI&DS",
        "serialNo": "SN-RPI-40912",
        "quantity": 50,
        "available": 4,
        "location": "Block A, AI IoT Lab",
        "status": "Low Stock",
        "lastUpdated": "2026-07-29"
    },
    {
        "id": "AIT-ECE-1003",
        "name": "Digital Storage Oscilloscope 100MHz 2-Ch",
        "category": "Laboratory Equipment",
        "department": "ECE",
        "serialNo": "SN-DSO-10294",
        "quantity": 24,
        "available": 18,
        "location": "Block B, ECE Circuit Lab",
        "status": "Available",
        "lastUpdated": "2026-07-30"
    }
]

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        "status": "online",
        "system": "CampusStock - Adithya Institute of Technology Inventory API",
        "version": "2.5",
        "accreditation": "NAAC A+ Autonomous Institution"
    })

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = data.get('username')
    password = data.get('password')
    role = data.get('role', 'Administrator')

    if not username or not password:
        return jsonify({"error": "Username and password required"}), 400

    # Simulate JWT Token Generation
    mock_token = f"jwt_ait_{username}_{int(datetime.datetime.now().timestamp())}"
    
    return jsonify({
        "message": "Authentication Successful",
        "token": mock_token,
        "user": {
            "name": f"{username} (AIT {role})",
            "username": username,
            "role": role,
            "department": "Central Admin" if role == "Administrator" else "CSE"
        }
    }), 200

@app.route('/api/inventory', methods=['GET'])
def get_inventory():
    dept = request.args.get('department')
    status = request.args.get('status')
    
    results = INVENTORY_DB
    if dept and dept != 'ALL':
        results = [i for i in results if i['department'] == dept]
    if status and status != 'ALL':
        results = [i for i in results if i['status'] == status]
        
    return jsonify({
        "count": len(results),
        "assets": results
    }), 200

@app.route('/api/inventory', methods=['POST'])
def add_asset():
    data = request.get_json() or {}
    new_id = f"AIT-{data.get('department', 'GEN')}-{len(INVENTORY_DB) + 1001}"
    
    new_asset = {
        "id": new_id,
        "name": data.get("name"),
        "category": data.get("category", "Laboratory Equipment"),
        "department": data.get("department", "CSE"),
        "serialNo": data.get("serialNo", f"SN-{len(INVENTORY_DB)}"),
        "quantity": int(data.get("quantity", 1)),
        "available": int(data.get("quantity", 1)),
        "location": data.get("location", "Main Store"),
        "status": "Available",
        "lastUpdated": str(datetime.date.today())
    }
    INVENTORY_DB.insert(0, new_asset)
    return jsonify({"message": "Asset registered successfully", "asset": new_asset}), 201

@app.route('/api/stats', methods=['GET'])
def get_stats():
    total_items = sum(i['quantity'] for i in INVENTORY_DB)
    available_items = sum(i['available'] for i in INVENTORY_DB)
    low_stock = len([i for i in INVENTORY_DB if i['status'] == 'Low Stock'])
    
    return jsonify({
        "totalItems": total_items,
        "availableItems": available_items,
        "issuedItems": total_items - available_items,
        "lowStockAlerts": low_stock,
        "departmentsCount": 10
    }), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
