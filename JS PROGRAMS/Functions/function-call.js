function processOrder(item, price, callback) {
  console.log("Order received for: " + item);
  let discountPrice = price - 5; // $5 off
  callback(discountPrice);
}

function showReceipt(finalAmount) {
  console.log("Please pay: $" + finalAmount);
}

processOrder("Pizza", 20, showReceipt);
