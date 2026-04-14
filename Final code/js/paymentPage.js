var form = document.querySelector('form');
var cardNumberInput = document.getElementById('cardnumber');
cardNumberInput.addEventListener('input', function() {
    var start = this.selectionStart;
    var end = this.selectionEnd;
    this.value = this.value.replace(/(\d{4})(?!\d)/g, '$1 ').trim();
    this.setSelectionRange(start, end);
});
form.addEventListener('submit', function(event) {
    event.preventDefault();
    var personName = document.querySelector('input[type="text"]').value;
    var cardNumber = document.getElementById('cardnumber').value;
    var expiryDate = document.getElementById('expirydate').value;
    var cvv = document.getElementById('cvv').value;
    if (!personName || /\d/.test(personName)) {
        alert('Please enter a valid name.');
        return;
    }
    if (cardNumber.length !== 16 || !/^\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}$/.test(cardNumber)) {
        alert('Please enter a valid card number.');
        return;
    }
    if (new Date() > new Date(expiryDate)) {
        alert('The expiry date cannot be in the past.');
        return;
    }
    var paymentDetails = {
        personName: personName,
        cardNumber: cardNumber,
        expiryDate: expiryDate,
        cvv: cvv
    };
    // Get the cartItems from local storage
    var cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    // Add the cartItems to the itemOrdered array
    var itemOrdered = JSON.parse(localStorage.getItem('itemOrdered')) || [];
    itemOrdered.push(...cartItems, paymentDetails);
    localStorage.setItem('itemOrdered', JSON.stringify(itemOrdered));

    // Clear the cartItems array
    localStorage.setItem('cartItems', JSON.stringify([]));

    // Display a success message
    var successMessage = document.createElement('div');
    successMessage.classList.add('successMessage');
    successMessage.textContent = 'Payment successful! Your order has been placed.';
    successMessage.className = 'success-message';
    document.body.appendChild(successMessage);

    // Remove the success message after 3 seconds
    setTimeout(function() {
        successMessage.parentNode.removeChild(successMessage);
        window.location.href = '../index.html';
    }, 5000);
    
});
