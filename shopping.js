function processCheckout() {
      let cartItems = parseInt(document.getElementById("cartItems").value);
      let totalAmount = parseFloat(document.getElementById("totalAmount").value);
      let deliveryCity = document.getElementById("deliveryCity").value;
      let paymentChoice = parseInt(document.getElementById("paymentChoice").value);

      let output = "";

      // 1. if – Check if the cart has at least 1 item
      if (cartItems > 0) {
        output += "✅ Proceed to checkout<br>";

        // 2. if...else – Free shipping or not
        let shippingCharge = (totalAmount >= 500) ? 0 : 50;
        output += (shippingCharge === 0) 
          ? "🚚 Free Shipping<br>" 
          : "🚚 Shipping Charge: ₹50<br>";

        // 3. if...else if...else – Apply discounts
        let discount = 0;
        if (totalAmount >= 2000) {
          discount = 0.20;
        } else if (totalAmount >= 1000) {
          discount = 0.10;
        } else if (totalAmount >= 500) {
          discount = 0.05;
        } else {
          discount = 0;
        }

        let discountAmount = totalAmount * discount;
        let finalAmount = totalAmount - discountAmount + shippingCharge;
        output += `💰 Discount Applied: ₹${discountAmount}<br>`;
        output += `🛒 Final Amount: ₹${finalAmount}<br>`;

        // 4. switch – Payment Method
        let paymentMethod;
        switch (paymentChoice) {
          case 1: paymentMethod = "UPI"; break;
          case 2: paymentMethod = "Credit Card"; break;
          case 3: paymentMethod = "Cash on Delivery (COD)"; break;
          default: paymentMethod = "Invalid Choice";
        }
        output += `💳 Payment Method: ${paymentMethod}<br>`;

        // 5. ternary – Cashback eligibility
        let cashbackMessage = (paymentChoice === 1 || paymentChoice === 2)
          ? "🎉 Eligible for Cashback"
          : "❌ Not eligible for Cashback";
        output += cashbackMessage + "<br>";

        // 6. logical operators – COD rules
        if (paymentChoice === 3) {
          let codAllowed = (finalAmount <= 3000 && deliveryCity === "Local");
          output += codAllowed 
            ? "✅ COD Available<br>" 
            : "❌ COD Not Allowed<br>";
        }

      } else {
        output = "❌ Cart is empty. Add items to proceed.";
      }

      document.getElementById("resultBox").innerHTML = output;
    }