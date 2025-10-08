
// Variáveis globais
let products = [];
let displayedProducts = [];
let filteredProducts = [];
let currentProductIndex = 0;
let cart = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    fetchProductsFromServer();
});

function fetchProductsFromServer() {
    fetch('get_products.php')
        .then(response => response.json())
        .then(data => {
            products = data;
            filteredProducts = [...products];
            resetProductDisplay();
            loadProducts();
            setupEventListeners();
            updateCartDisplay();
        })
        .catch(err => {
            alert('Erro ao carregar produtos do servidor.');
        });
}

// Variáveis globais
// (Removido: variáveis duplicadas e inicialização antiga)

function setupEventListeners() {
    // Smooth scroll para navegação
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Event listener para cards de categoria
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterBySpecificCategory(category);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Event listener para pesquisa
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });

    // Event listener para formulário de contato (AJAX)
    document.querySelector('.contact-form form').addEventListener('submit', function(e) {
        e.preventDefault();
        const form = this;
        const nome = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const mensagem = form.querySelector('textarea').value.trim();

        if (!nome || !email || !mensagem) {
            showNotification('Por favor, preencha todos os campos.');
            return;
        }

        const formData = new FormData();
        formData.append('nome', nome);
        formData.append('email', email);
        formData.append('mensagem', mensagem);

        fetch('send_message.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('Mensagem enviada com sucesso!');
                form.reset();
            } else {
                showNotification(data.error || 'Erro ao enviar mensagem.');
            }
        })
        .catch(() => {
            showNotification('Erro ao enviar mensagem.');
        });
    });

    // Fechar modal ao clicar fora
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('productModal');
        if (e.target === modal) {
            closeModal();
        }
    });
}

function loadProducts(count = 6) {
    const productsGrid = document.getElementById('productsGrid');
    const startIndex = currentProductIndex;
    const endIndex = Math.min(startIndex + count, filteredProducts.length);
    
    for (let i = startIndex; i < endIndex; i++) {
        const product = filteredProducts[i];
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
        displayedProducts.push(product);
    }
    
    currentProductIndex = endIndex;
    
    // Mostrar/ocultar botão "Carregar Mais"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (currentProductIndex >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}">
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-category">${getCategoryName(product.category)}</div>
            <div class="product-price">R$ ${product.price.toFixed(2)}</div>
            <div class="product-description">${product.description.substring(0, 100)}...</div>
            <div class="product-actions">
                <button class="btn-primary" onclick="addToCartQuick(${product.id})">
                    <i class="fas fa-cart-plus"></i> Adicionar
                </button>
                <button class="btn-secondary" onclick="openProductModal(${product.id})">
                    Ver Detalhes
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function getCategoryName(category) {
    const categoryNames = {
        'madeira-macica': 'Madeira Maciça',
        'madeira-laminada': 'Madeira Laminada',
        'compensados': 'Compensados',
        'mdf-mdp': 'MDF/MDP',
        'decks': 'Decks'
    };
    return categoryNames[category] || category;
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        resetProducts();
        return;
    }
    
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        getCategoryName(product.category).toLowerCase().includes(searchTerm)
    );
    
    resetProductDisplay();
    loadProducts();
    
    // Scroll para produtos
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function filterByCategory() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    applyFilters();
}

function filterByPrice() {
    applyFilters();
}

function filterBySpecificCategory(category) {
    document.getElementById('categoryFilter').value = category;
    applyFilters();
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredProducts = products.filter(product => {
        // Filtro por categoria
        if (categoryFilter && product.category !== categoryFilter) {
            return false;
        }
        
        // Filtro por preço
        if (priceFilter) {
            const price = product.price;
            switch (priceFilter) {
                case '0-50':
                    if (price > 50) return false;
                    break;
                case '50-100':
                    if (price <= 50 || price > 100) return false;
                    break;
                case '100-200':
                    if (price <= 100 || price > 200) return false;
                    break;
                case '200+':
                    if (price <= 200) return false;
                    break;
            }
        }
        
        // Filtro por busca
        if (searchTerm && 
            !product.name.toLowerCase().includes(searchTerm) &&
            !product.description.toLowerCase().includes(searchTerm) &&
            !getCategoryName(product.category).toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        return true;
    });
    
    resetProductDisplay();
    loadProducts();
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    resetProducts();
}

function resetProducts() {
    filteredProducts = [...products];
    resetProductDisplay();
    loadProducts();
}

function resetProductDisplay() {
    document.getElementById('productsGrid').innerHTML = '';
    displayedProducts = [];
    currentProductIndex = 0;
}

function loadMoreProducts() {
    loadProducts(6);
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').innerHTML = `<span style="font-size: 8rem;">${product.image}</span>`;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalPrice').textContent = `R$ ${product.price.toFixed(2)}`;
    document.getElementById('modalDescription').textContent = product.description;
    
    // Especificações
    const specsDiv = document.getElementById('modalSpecs');
    specsDiv.innerHTML = '<h4>Especificações Técnicas:</h4><ul>';
    for (const [key, value] of Object.entries(product.specs)) {
        specsDiv.innerHTML += `<li><strong>${key}:</strong> ${value}</li>`;
    }
    specsDiv.innerHTML += '</ul>';
    
    // Resetar quantidade
    document.getElementById('quantityInput').value = 1;
    
    // Armazenar ID do produto no modal para uso posterior
    document.getElementById('productModal').setAttribute('data-product-id', productId);
    
    // Mostrar modal
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function addToCart() {
    const productId = parseInt(document.getElementById('productModal').getAttribute('data-product-id'));
    const quantity = parseInt(document.getElementById('quantityInput').value);
    addToCartWithQuantity(productId, quantity);
    closeModal();
}

function addToCartQuick(productId) {
    addToCartWithQuantity(productId, 1);
}

function addToCartWithQuantity(productId, quantity) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Verificar se o produto já está no carrinho
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    updateCartDisplay();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = cartCount;
}

function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4a7c59;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Event listener para o ícone do carrinho
document.querySelector('.cart-icon').addEventListener('click', function() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!');
        return;
    }
    
    let cartSummary = 'Itens no carrinho:\n\n';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartSummary += `${item.name}\n`;
        cartSummary += `Quantidade: ${item.quantity}\n`;
        cartSummary += `Subtotal: R$ ${itemTotal.toFixed(2)}\n\n`;
        total += itemTotal;
    });
    
    cartSummary += `Total: R$ ${total.toFixed(2)}`;
    
    alert(cartSummary);
});

// Scroll suave para links do footer
document.querySelectorAll('.footer a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Adicionar efeito de fade-in aos elementos quando entram na viewport
function addFadeInEffect() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Aplicar aos cards de produto e categoria
    document.querySelectorAll('.product-card, .category-card, .feature').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar efeitos visuais após o carregamento
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addFadeInEffect, 500);
});

// Keyboard navigation para modal
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('productModal');
    if (modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeModal();
        }
    }
});

// Adicionar funcionalidade de zoom nas imagens dos produtos
document.addEventListener('click', function(e) {
    if (e.target.closest('.product-image')) {
        const productCard = e.target.closest('.product-card');
        const productId = getProductIdFromCard(productCard);
        if (productId) {
            openProductModal(productId);
        }
    }
});

function getProductIdFromCard(card) {
    const productName = card.querySelector('.product-name').textContent;
    const product = products.find(p => p.name === productName);
    return product ? product.id : null;
}