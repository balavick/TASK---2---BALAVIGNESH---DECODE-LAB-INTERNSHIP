// ==========================================
// BV ELECTRONICS - BACKEND API CORE ENGINE
// DecodeLabs Track: Project 2 (Backend Master)
// ==========================================

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000; 

// MIDDLEWARE LAYER (Page 8: Processing network streams)
app.use(cors());          
app.use(express.json());  

// ARCHITECT THE HARDWARE DATABASE (Mock Database Storage Array)
let productsInventory = [
    {
        id: 1,
        name: "BV-X1 Active Noise Cancelling Headphones",
        category: "Premium Audio",
        price: "$299.99",
        specs: "45-Hour Battery, Hybrid ANC, Recycled Aluminum Shell",
        inStock: true
    },
    {
        id: 2,
        name: "BV Smart Automation Hub",
        category: "Smart Automation",
        price: "149.50",
        specs: "Biometric security integration, grounding smart ecosystem hubs",
        inStock: true
    },
    {
        id: 3,
        name: "BV Biometric Wearable Tracker",
        category: "Wearable Tech",
        price: "$199.00",
        specs: "Real-time vitals matrix casing, refined composite band",
        inStock: false
    }
];

let clientSubmissions = [];

// ==========================================
// RESTFUL ENDPOINTS (Page 10 API Nouns Blueprint)
// ==========================================

// ROOT LOG: Check if server is alive
app.get('/', (req, res) => {
    res.json({ 
        status: "Online", 
        message: "BV Electronics Central Command API Nervous System is active." 
    });
});

/**
 * METHOD: GET | ENDPOINT: /api/products
 * PURPOSE: Retrieves the full catalog resource mapping array
 */
app.get('/api/products', (req, res) => {
    console.log("📥 Received request: Fetching product inventory matrix...");
    res.status(200).json(productsInventory);
});

/**
 * METHOD: POST | ENDPOINT: /api/submissions
 * PURPOSE: Captures client-side web input actions, validates data
 */
app.post('/api/submissions', (req, res) => {
    console.log("📤 Incoming Action Data Pack Found:", req.body);
    
    const { name, email, queryMessage } = req.body;

    // MANDATORY BACKEND VALIDATION CRITERIA (Page 4)
    if (!name || !email || !queryMessage) {
        return res.status(400).json({ 
            success: false, 
            error: "Data Validation Failed. Fields are strictly required." 
        });
    }

    const newSubmission = {
        id: clientSubmissions.length + 1,
        name: name,
        email: email,
        queryMessage: queryMessage,
        receivedAt: new Date().toISOString()
    };

    clientSubmissions.push(newSubmission);

    res.status(201).json({
        success: true,
        message: "Secure transaction record created inside server memory ledger.",
        storedData: newSubmission
    });
});

// START THE SERVER
app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 BV Electronics Engine Running Live!`);
    console.log(`📡 Local server listening path: http://localhost:${PORT}`);
    console.log(`👉 Test GET data feed directly at: http://localhost:${PORT}/api/products`);
    console.log(`======================================================\n`);
});