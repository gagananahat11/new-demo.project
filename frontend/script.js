// POST user info
async function saveUser() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    });

    const result = await response.json();
    alert(result.message || 'Saved!');
}

// GET products
async function loadProducts() {
    const email = document.getElementById('email').value;
    const response = await fetch(`/api/products?email=${encodeURIComponent(email)}`);
    const products = await response.json();

    const productList = document.getElementById('products');
    productList.innerHTML = '';

    if (Array.isArray(products)) {
        products.forEach(p => {
            const li = document.createElement('li');
            li.textContent = `${p.name} - $${p.price}`;
            productList.appendChild(li);
        });
    } else {
        alert(products.error || 'No products found');
    }
}

