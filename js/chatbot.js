// Global variables for simple state management
let userLocation = "";
let userBudget = "";
let userBedrooms = "";

function Press() {
    const chatBox = document.getElementById("chat-box");
    chatBox.style.display = chatBox.style.display === "none" ? "flex" : "none";
    
    const chatSpace = document.getElementById("chat-space");
    if (chatSpace.innerHTML.trim() === "") {
        addMessage("Kuzuzangpo la! 👋 Welcome to RentEase Bhutan.", "bot");
        addMessage("I'm here to help you find the perfect rental property.", "bot");
    }
}

function addMessage(text, sender) {
    const chatSpace = document.getElementById("chat-space");
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    chatSpace.appendChild(msg);
    chatSpace.scrollTop = chatSpace.scrollHeight;
}

function botReply(userText) {
    const text = userText.toLowerCase().trim();

    // Greetings
    const greetings = ["hi", "hello", "hii", "hey", "hy", "kuzu", "kuzuzangpo"];
    if (greetings.some(g => text.includes(g))) {
        return "Kuzuzangpo la! 👋 How can I help you today? Are you looking for a rental?";
    }

    // Property Search Intent
    else if (text.includes("rent") || text.includes("house") || text.includes("apartment")|| 
             text.includes("find") || text.includes("search") || text.includes("want")) {
        
        return "Great! Let's find the perfect home for you.\n\nCould you tell me which location you're looking for? (e.g., Phuntsholing, Thimphu, Paro)";
    }

    // Location Handling
    else if (text.includes("phuntsholing") || text.includes("thimphu") || text.includes("paro") || 
             text.includes("punakha") || text.includes("location")) {
        
        userLocation = userText;
        return `Got it! You're looking in **${userText}**.\n\nWhat's your monthly budget? (e.g., 15000 to 30000)`;
    }

    // Budget Handling
    else if (text.includes("nu") || text.match(/\d+/) || text.includes("budget") || text.includes("price")) {
        
        userBudget = userText;
        return "Thank you! How many bedrooms do you need?\n(1BHK, 2BHK, 3BHK or more)";
    }

    // Bedrooms Handling
    else if (text.includes("bhk") || text.includes("bedroom") || text.includes("room")) {
        
        userBedrooms = userText;
        return  `Perfect! I've found several properties in ${userLocation || "your area"} within your budget.\n\nWould you like to see available options?`;
    }

    // Viewing Request
    else if (text.includes("view") || text.includes("visit") || text.includes("see") || text.includes("book")) {
        return "Excellent choice! 📅 When would you like to schedule a viewing?\n\nYou can say: Today, Tomorrow, This weekend";
    }

    // Schedule Viewing
    else if (text.includes("today") || text.includes("tomorrow") || text.includes("weekend")) {
        return `✅ Viewing scheduled for **${userText}**.\n\nI will send you the property address and owner contact shortly. Anything else I can help with?`;
    }

    // Apply / Application
    else if (text.includes("apply") || text.includes("application")) {
        return "Great! To proceed with the application, you will need:\n• Valid CID\n• Income proof\n\nShall I start your application now?";
    }

    // Posting Property
    else if (text.includes("post") || text.includes("list") || text.includes("owner") ||  text.includes("rent out")) {
        return "Awesome! Let's list your property.\n\nWhat type of property do you want to rent out? (Apartment / House / Studio)";
    }

    // Contact / Help
    else if (text.includes("contact") || text.includes("number") || text.includes("call")) {
        return "You can reach our support team at +975-17 123 456 or email us at rentals@bhutanease.com";
    }

    // Thank you
    else if (text.includes("thank")) {
        return "You're most welcome! 🏡 I'm always here if you need help finding your dream home.";
    }
    // Negotiation / Price complaint
    else if (text.includes("expensive") || text.includes("high") || text.includes("cheap")) {
        return "I understand. Would you like me to:\n1. Show cheaper options\n2. Negotiate with the owner for you?";
    }

    // Default / Fallback
    else {
        return "I'm sorry, I didn't fully understand. You can try saying things like:\n• Find house in Phuntsholing\n• What's my budget\n• Book a viewing\n• Post my property";
    }
}

// Send Button
document.getElementById("send-btn").addEventListener("click", () => {
    const input = document.getElementById("user-input");
    const userText = input.value.trim();
    
    if (userText !== "") {
        addMessage(userText, "user");
        input.value = "";
        
        setTimeout(() => {
            const reply = botReply(userText);
            addMessage(reply, "bot");
        }, 600);
    }
});

// Enter Key Support
document.getElementById("user-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        document.getElementById("send-btn").click();
    }
});