  const bigBigContainer = document.querySelector('.bigBigContainer');
  let productData; // Global variable to store product data

  // Fetch product data outside of displayCart
  fetch('../product.json')
    .then((response) => response.json())
    .then((data) => {
      productData = data; // Store product data in the global variable
      // Call functions that depend on productData
      displayCart();
    })
    .catch((error) => {
      console.error('Error fetching product data:', error);
    });

    document.addEventListener('DOMContentLoaded', () => {
      // Add mouseover event to dynamically added cartContainerBody elements
      bigBigContainer.addEventListener('mouseover', function(e) {
          if (e.target.closest('.bigBigContainer')) {
              const item = e.target.closest('.bigBigContainer');
              const wave = document.createElement('div');
              wave.className = 'wave';
              const rect = item.getBoundingClientRect();
              const waveX = e.clientX - rect.left;
              const waveY = e.clientY - rect.top;
  
              wave.style.left = `${waveX}px`;
              wave.style.top = `${waveY}px`;
  
              item.appendChild(wave);
  
              // Trigger the animation
              setTimeout(() => {
                  wave.classList.add('animate');
              }, 0);
  
              // Remove the wave after animation completes
              setTimeout(() => {
                  wave.remove();
              }, 500); // Duration of the animation
          }
      });
  });
  
  

  document.addEventListener('click', (event) => {
    if (event.target.classList.contains('cartDecreaseButton')) {
      const itemId = Number(event.target.closest('.cartContainerBody').querySelector('.cartQuantityValue').dataset.itemId);
      handleDecreaseButtonClick(itemId);
      displayCartAgain(); // Call displayCart after handling decrease button click
    }
    if (event.target.classList.contains('cartIncreaseButton')) {
      const itemId = Number(event.target.closest('.cartContainerBody').querySelector('.cartQuantityValue').dataset.itemId);
      handleIncreaseButtonClick(itemId);
      displayCartAgain(); // Call displayCart after handling increase button click
    }
  });

  function handleDecreaseButtonClick(itemId) {
    const cartItems = getCartItems();
    const itemIndex = cartItems.findIndex((item) => item.itemId === itemId.toString());

    if (itemIndex !== -1) {
      const item = cartItems[itemIndex];
      if (item.quantity > 1) {
        item.quantity--;
        saveCartItems(cartItems.map((item) => (item.itemId === itemId.toString() ? { itemId: item.itemId, quantity: item.quantity.toString() } : item)));
      } else {
        removeItemFromCart(itemId);
      }
      displayCartAgain();
    }
  }

  function handleIncreaseButtonClick(itemId) {
    const cartItems = getCartItems();
    const itemIndex = cartItems.findIndex((item) => item.itemId === itemId.toString());

    if (itemIndex !== -1) {
      const item = cartItems[itemIndex];
      item.quantity++;
      saveCartItems(cartItems.map((item) => (item.itemId === itemId.toString() ? { itemId: item.itemId, quantity: item.quantity.toString() } : item)));
      displayCartAgain();
    }
  }

  function removeItemFromCart(itemId) {
    const cartItems = getCartItems();
    const updatedCartItems = cartItems.filter((item) => item.itemId !== itemId.toString());
    saveCartItems(updatedCartItems);
    const existingCartItem = document.querySelector(`.cartContainerBody[data-item-id="${itemId}"]`);
    if (existingCartItem) {
      existingCartItem.remove();
    }
  }

  function saveCartItems(cartItems) {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }

  function getCartItems() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    return cartItems.map((item) => ({ itemId: item.itemId.toString(), quantity: item.quantity.toString() }));
  }

  function displayCart() {
    const cartItems = getCartItems();
    let grandTotal = 0;
    if (!cartItems || cartItems.length === 0) {
      const emptyCartMessage = document.createElement('div');
      emptyCartMessage.innerText = 'Your cart is empty';
      bigBigContainer.appendChild(emptyCartMessage);
    } else {
      cartItems.forEach((item) => {
        let subtotal = 0; // Declare subtotal here
        const existingCartItem = document.querySelector(`.cartContainerBody[data-item-id="${item.itemId}"]`);
        if (existingCartItem) {
          // If the cart item already exists, update its input value
          const quantityElement = existingCartItem.querySelector('.cartQuantityValue');
          const newquantity = parseInt(quantityElement.textContent) + parseInt(item.quantity);
          quantityElement.textContent = newquantity;
          subtotal = parseFloat(quantityElement.textContent) * parseFloat(existingCartItem.querySelector('.prc').textContent); // Update subtotal
        } else {
          const product = productData.find(p => p.id.toString() === item.itemId);
          if (product) {
            const cartContainerBody = document.createElement('div');
            cartContainerBody.classList.add('cartContainerBody');
            cartContainerBody.setAttribute('data-item-id', item.itemId); // Set the data-item-id attribute
            subtotal = product.price * item.quantity; // Calculate subtotal
            cartContainerBody.innerHTML = `
              <div class="cartItemImage">
                <a href="../${product.folder}/${product.html}"><img src="../${product.image}" alt="${product.name}"></a>
              </div>  
              <div class="name">
                  ${product.name}
              </div>
              <div class="prc">
                  ${product.price.toFixed(2)}
              </div>
              <div class="cartItemQuantity">
                  <div class="cartDecreaseButton">
                      <
                  </div>
                  <div class="cartQuantityValue" data-item-id="${item.itemId}">
                      ${item.quantity}
                  </div>
                  <div class="cartIncreaseButton">
                      >
                  </div>
              </div>
              <div class="cartSubTotal" data-item-id="${item.itemId}">
                  ${subtotal.toFixed(2)}
              </div>
            `;
            bigBigContainer.appendChild(cartContainerBody);
          }
        }
        grandTotal += subtotal;
      });
      const grandTotalClass = document.querySelector('.grandTotal');
      grandTotalClass.innerText = 'RM' + grandTotal.toFixed(2);
    }
  }

  function displayCartAgain() {
    const cartItems = getCartItems();
    let grandTotal = 0;
    {
      cartItems.forEach((item) => {
        let subtotal = 0;
        const existingCartItem = document.querySelector(`.cartContainerBody[data-item-id="${item.itemId}"]`);
        if (existingCartItem) {
          const quantityElement = existingCartItem.querySelector('.cartQuantityValue');
          const newquantity = parseInt(item.quantity);
          quantityElement.textContent = newquantity;
          subtotal = parseFloat(quantityElement.textContent) * parseFloat(existingCartItem.querySelector('.prc').textContent);
          console.log(subtotal)
          const cartSubTotalElement = existingCartItem.querySelector(`.cartSubTotal[data-item-id="${item.itemId}"]`);
          cartSubTotalElement.textContent = subtotal.toFixed(2);
        } else {
          const product = productData.find(p => p.id.toString() === item.itemId);
          if (product) {
            const cartContainerBody = document.createElement('div');
            cartContainerBody.classList.add('cartContainerBody');
            cartContainerBody.setAttribute('data-item-id', item.itemId); // Set the data-item-id attribute
            subtotal = product.price * item.quantity; // Calculate subtotal
            cartContainerBody.innerHTML = `
              <div class="cartItemImage">
                <a href="../${product.folder}/${product.html}"><img src="../${product.image}" alt="${product.name}"></a>
              </div>  
              <div class="name">
                  ${product.name}
              </div>
              <div class="prc">
                ${product.price.toFixed(2)}
              </div>
              <div class="cartItemQuantity">
                  <div class="cartDecreaseButton">
                      <
                  </div>
                  <div class="cartQuantityValue" data-item-id="${item.itemId}">
                      ${item.quantity}
                  </div>
                  <div class="cartIncreaseButton">
                      >
                  </div>
              </div>
              <div class="cartSubTotal" data-item-id="${item.itemId}">
                  ${subtotal.toFixed(2)}
              </div>
            `;
            bigBigContainer.appendChild(cartContainerBody);
          }
        }
        grandTotal += subtotal;
      });
      const grandTotalClass = document.querySelector('.grandTotal');
      grandTotalClass.innerText = 'RM' + grandTotal.toFixed(2);
    }
  }
