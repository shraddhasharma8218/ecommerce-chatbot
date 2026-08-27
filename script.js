function sendMessage(){
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");
  if(input.value.trim() === "") return;
  chatBox.innerHTML += `<div class="user-msg">${input.value}</div>`;
  const reply = getReply(input.value);
  setTimeout(()=>{
    chatBox.innerHTML += `<div class="bot-msg">${reply}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  },400);
  input.value = "";
}
function quickReply(text){
  document.getElementById("userInput").value = text;
  sendMessage();
}
function newChat(){ document.getElementById("chatBox").innerHTML = `<div class="bot-msg">New chat started! How can I help you today?</div>`; }
function showWelcome(){ newChat(); }

function getReply(message){
  const text = message.toLowerCase();
  // Greetings
  if(text.includes("hello") || text.includes("hi") || text.includes("hey")){
    return "Hello! 👋 Welcome to ShopEase. I can help you find products, track orders, and check offers.";
  }
  // Product search
  else if(text.includes("shoes") || text.includes("sneaker")){
    return "We have Nike, Adidas, Puma shoes. Range: Rs. 1499 - Rs. 7999. Tell me your size & budget?";
  }
  else if(text.includes("tshirt") || text.includes("t-shirt") || text.includes("shirt")){
    return "T-shirts available from Rs. 399. Brands: Zara, H&M, Roadster. Which color you prefer?";
  }
  else if(text.includes("trending") || text.includes("popular") || text.includes("best seller")){
    return "🔥 Trending Now: 1. Air Jordan Shoes - Rs. 4999 2. Oversized T-shirt - Rs. 699 3. Smart Watch - Rs. 2499";
  }
  else if(text.includes("under 2000") || text.includes("budget")){
    return "Under 2000 we have: Shoes (1499), T-shirts (399-799), Jeans (1299), Watches (1999). Which category?";
  }
  // Order related
  else if(text.includes("track") || text.includes("my order") || text.includes("where is my order")){
    return "Your order #SE-88421 is currently being processed and will be shipped tomorrow. You will get tracking link on WhatsApp.";
  }
  else if(text.includes("cancel")){
    return "You can cancel order within 12 hours of purchase from My Orders section. Need help canceling?";
  }
  // Return
  else if(text.includes("return") || text.includes("replace")){
    return "You can return any item within 30 days of purchase. Product should have tags intact. Visit Returns page or I can create return request.";
  }
  // Payment
  else if(text.includes("payment") || text.includes("cod") || text.includes("upi") || text.includes("card")){
    return "We accept: COD, UPI (GPay/PhonePe), Debit/Credit Cards, Net Banking, and EMI options available. No extra charges for COD.";
  }
  // Delivery
  else if(text.includes("delivery") || text.includes("shipping") || text.includes("free delivery")){
    return "Standard delivery takes 3-5 business days. Free shipping on orders over Rs. 500. Express delivery available for Rs. 99 extra (24-48 hrs).";
  }
  // Offers
  else if(text.includes("offer") || text.includes("discount") || text.includes("coupon")){
    return "Today's Offer: FLAT 20% OFF on first order - Use code FIRST20. Plus Buy 2 Get 1 Free on T-shirts!";
  }
  else if(text.includes("contact") || text.includes("support") || text.includes("help")){
    return "Contact us: support@shopease.com | Call: 1800-123-4567 (10AM-7PM). You can also chat here!";
  }
  else{
    return "I'm here to help! You can ask me about: Products (shoes, tshirt), Price under 2000, Trending items, Track Order, Return Policy, Payment Methods, Delivery Time, Offers.";
  }
}