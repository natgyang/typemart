const products = [
  { name: 'fanny pack', price: 30, preOrder: true },
  { name: 'beanie', price: 15, preOrder: false },
  { name: 'tote bag', price: 20, preOrder: false },
  { name: 'shirt', price: 20, preOrder: true },
  { name: 'hoodie', price: 43, preOrder: true }
];

function generateReceipt() {
  const productName = document.getElementById('product-select').value;
  const shippingAddress = document.getElementById('address-input').value;

  const product = products.filter(p => p.name === productName)[0];

  const preorderNotice = document.getElementById('preorder-notice');
  if (product.preOrder) {
    preorderNotice.style.display = 'block';
  } else {
    preorderNotice.style.display = 'none';
  }

  let shipping;
  let taxPercent;

  if (product.price >= 25) {
    shipping = 0;
  } else {
    shipping = 5;
  }

  if (shippingAddress.match('New York')) {
    taxPercent = 0.1;
  } else {
    taxPercent = 0.05;
  }

  const taxTotal = product.price * taxPercent;
  const total = product.price + taxTotal + shipping;

  const rows = document.getElementById('receipt-rows');
  rows.innerHTML = `
    <div class="receipt-row">
      <span class="row-label">Product</span>
      <span class="row-value">${product.name}</span>
    </div>
    <div class="receipt-row">
      <span class="row-label">Address</span>
      <span class="row-value" style="text-align:right;max-width:60%">${shippingAddress}</span>
    </div>
    <div class="receipt-row">
      <span class="row-label">Price</span>
      <span class="row-value">$${product.price.toFixed(2)}</span>
    </div>
    <div class="receipt-row">
      <span class="row-label">Tax (${taxPercent * 100}%)</span>
      <span class="row-value">$${taxTotal.toFixed(2)}</span>
    </div>
    <div class="receipt-row">
      <span class="row-label">Shipping</span>
      <span class="row-value ${shipping === 0 ? 'free-shipping' : ''}">${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
    </div>
  `;

  document.getElementById('receipt-total').innerHTML = `
    <span class="total-label">Total</span>
    <span class="total-value">$${total.toFixed(2)}</span>
  `;

  document.getElementById('result').style.display = 'block';
}