document.addEventListener('DOMContentLoaded', () => {
  const placeOrderButton = document.querySelector('.placeOrder');
  const checkoutForm = document.querySelector('.checkoutForm form');
  placeOrderButton.addEventListener('click', (event) => {
    if (!checkoutForm.checkValidity()) {
      event.preventDefault();
      checkoutForm.reportValidity();
    } else {
      storeAddress();
    }
  });

  const orderSummary = document.querySelector('.orderSummary');
  const orderTotal = document.querySelector('.orderTotal');
  const paymentDetails = document.querySelector('.paymentDetails');
  // Fetch product data outside of displayOrderSummary
  fetch('../product.json')
    .then((response) => response.json())
    .then((productData) => {
      displayOrderSummary(productData);
    })
    .catch((error) => {
      console.error('Error fetching product data:', error);
    });
  function displayOrderSummary(productData) {
    const cartItems = getCartItems();
    let merchandiseSubtotal = 0;
    if (!cartItems || cartItems.length === 0) {
      const emptyCartMessage = document.createElement('div');
      emptyCartMessage.innerText = 'Your cart is empty';
      orderSummary.appendChild(emptyCartMessage);
    } else {
      cartItems.forEach((item) => {
        const product = productData.find((p) => p.id.toString() === item.itemId);
        if (product) {
          const itemList = document.createElement('div');
          itemList.classList.add('itemList');
          itemList.innerHTML = `
            <div class="itemImg">
            <a href="../${product.folder}/${product.html}"><img src="../${product.image}" alt="${product.name}"></a>
            </div>
            <div class="itemDesc">
              <div class="itemName">
                ${product.name}
              </div>
              <div class="itemPrice">
                RM${product.price.toFixed(2)}
              </div>
              <div class="itemQty">
                x${item.quantity}
              </div>
            </div>              
          `;
          orderSummary.appendChild(itemList);
          merchandiseSubtotal += product.price * item.quantity;
        }
      });
      const shippingFee = 0;
      let discount = 0;
      if (merchandiseSubtotal > 200) {
        discount = merchandiseSubtotal * 0.1;
      }
      const totalPayment = merchandiseSubtotal + shippingFee - discount;
      orderTotal.innerText = `Order Total: RM${totalPayment.toFixed(2)}`;
      paymentDetails.innerHTML = `
        <p>Merchandise Subtotal </p>
        <p>:</p>
        <p class="value">RM${merchandiseSubtotal.toFixed(2)}</p>
        <p>Shipping Fee </p>
        <p>:</p>
        <p class="value">RM${shippingFee.toFixed(2)}</p>
        <p>Discount </p>
        <p>:</p>
        <p class="value">RM${discount.toFixed(2)}</p>
        <p>Total Payment </p>
        <p>:</p>
        <p class="value">RM${totalPayment.toFixed(2)}</p>
      `;
    }
  }
  function getCartItems() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    return cartItems.map((item) => ({ itemId: item.itemId.toString(), quantity: item.quantity.toString() }));
  }
});

function storeAddress() {
  var name = document.getElementById('name').value;
  var phone = document.getElementById('phone').value;
  var address = document.getElementById('address').value;

  var deliveryAddress = {
    name: name,
    phone: phone,
    address: address
  };

  localStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));

  window.location.href = 'paymentPage.html';
}


