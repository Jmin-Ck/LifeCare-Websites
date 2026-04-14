const addToCartButtons = document.querySelectorAll('.cart_btn');

addToCartButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        // Get the data-item-id attribute value
        const itemId = button.getAttribute('data-item-id');
        
        // Get the quantity value (you need to adjust this based on your HTML structure)
        const quantity = parseInt(document.getElementById('input').value, 10); 

        // Store the data-item-id and quantity in local storage
        saveCartItems([{ itemId, quantity }]);
    });
});

function getCartItems() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    return cartItems.map((item) => ({ itemId: item.itemId.toString(), quantity: item.quantity.toString() }));
}

function saveCartItems(cartItems) {
    const existingCartItems = getCartItems();
    const index = existingCartItems.findIndex((item) => item.itemId === cartItems[0].itemId); 
    if (index !== -1) {
        existingCartItems[index].quantity = (parseInt(existingCartItems[index].quantity) + parseInt(cartItems[0].quantity)).toString();
    } else {
        existingCartItems.push({ itemId: cartItems[0].itemId.toString(), quantity: cartItems[0].quantity.toString() });
    }
    localStorage.setItem('cartItems', JSON.stringify(existingCartItems));
}
