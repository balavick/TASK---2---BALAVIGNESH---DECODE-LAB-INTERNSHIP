console.log("BV Electronics Frontend Dashboard Initialized");

// 1. Point directly to your active backend server engine path
const API_INVENTORY_URL = "http://localhost:5000/api/products";

// 2. Identify and handle the catalog core button
const exploreButton = document.getElementById("explore");

if (exploreButton) {
    console.log("🎯 Success: Connected to the EXPLORE CATALOG button element.");

    exploreButton.addEventListener("click", () => {
        console.log("Contacting backend service repository...");

        // Fetch the live products layout ledger directly from your background node server
        fetch(API_INVENTORY_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network failure or endpoint anomaly.");
                }
                return response.json(); 
            })
            .then(productsArray => {
                console.log("Data delivered successfully:", productsArray);
                
                // Construct a beautiful summary layout alert string
                let catalogAlertText = "--- LIVE BV ELECTRONICS CATALOG ---\n\n";
                productsArray.forEach(item => {
                    catalogAlertText += `📦 ${item.name}\n🔹 Cost: ${item.price}\n🔹 Features: ${item.specs}\n\n`;
                });
                
                alert(catalogAlertText);
            })
            .catch(err => {
                console.error("API Connection Error: ", err);
                alert("Unable to reach backend server ledger. Make sure your Black Command Prompt window is running 'node server.js'!");
            });
    });
}

// 3. SECURE NAVIGATION HUB INTERACTIVE LOGIC
// Maps standard context messages directly for the custom sidebar layout tags
const navigationHubActions = {
    "control-panel": "🔒 Access Denied: Entering secure Admin Control Dashboard requires multi-factor clearance authorization.",
    "live-inventory": "📊 Synchronization Active: Cross-referencing active warehouse SKU balances with local hardware arrays.",
    "performance-logs": "📈 Diagnostics Hub: System checks complete. Latency stable at 12ms. Core network interfaces running nominal.",
    "system-settings": "⚙️ Configuration Restricted: Local profile modifier options are locked. Contact your administrator."
};

// Loop through each action and attach an active tracking handler trigger to the webpage tags
Object.keys(navigationHubActions).forEach(linkId => {
    const interactiveLink = document.getElementById(linkId);
    if (interactiveLink) {
        interactiveLink.addEventListener("click", (event) => {
            event.preventDefault(); // Prevents the browser window from jumping or scrolling up
            console.log(`User selected dashboard section: ${linkId}`);
            alert(navigationHubActions[linkId]);
        });
    }
});