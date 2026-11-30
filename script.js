// BANCO DE DADOS DOS PRODUTOS
const products = [

    { id: 13, name: "01", category: "cachorro-quente", price: 8.00, desc: "Salsicha, queijo, presunto, milho e batata palha.", image: "imagens/dog-01.jpg" },
    { id: 14, name: "02", category: "cachorro-quente", price: 9.00, desc: "Salsicha, queijo, presunto, milho, bacon, batata palha e molho de alho.", image: "imagens/dog-02.jpg" },
    { id: 15, name: "03", category: "cachorro-quente", price: 10.00, desc: "Filé de frango, queijo, presunto, milho, bacon e batata palha.", image: "imagens/dog-03.jpg" },
    { id: 16, name: "04", category: "cachorro-quente", price: 10.00, desc: "Filé de frango, queijo, presunto, milho, batata palha e catupiry.", image: "imagens/dog-04.jpg" },
    { id: 17, name: "05", category: "cachorro-quente", price: 10.00, desc: "Filé de frango, queijo, presunto, milho, bacon, batata palha e molho de alho.", image: "imagens/dog-05.jpg" },
    { id: 18, name: "06", category: "cachorro-quente", price: 12.00, desc: "Filé de carne picado, queijo, bacon, milho e molho mostarda e mel.", image: "imagens/dog-06.jpg" },
    { id: 1, name: "X-Salada", category: "hamburgueres", price: 8.00, desc: "Hambúrguer 150g, queijo, presunto, alface e tomate.", image: "imagens/x-salada.jpg" },
    { id: 2, name: "X-Bacon", category: "hamburgueres", price: 9.00, desc: "Hambúrguer 150g, queijo, presunto, bacon, alface e tomate.", image: "img/x-bacon.jpg" },
    { id: 3, name: "X-Ovo", category: "hamburgueres", price: 10.00, desc: "Hambúrguer 150g, queijo, presunto, ovo, alface e tomate.", image: "imagens/x-ovo.jpg" },
    { id: 4, name: "X-Tudo", category: "hamburgueres", price: 11.00, desc: "Hambúrguer 150g, queijo, presunto, bacon, ovo, alface, tomate e molho de alho.", image: "imagens/x-tudo.jpg" },
    { id: 5, name: "X-Catupiry", category: "hamburgueres", price: 10.00, desc: "Hambúrguer 150g, queijo, presunto, milho, catupiry e batata palha.", image: "imagens/x-catupiry.jpg" },
    { id: 6, name: "X-Cheddar", category: "hamburgueres", price: 10.00, desc: "Hambúrguer 150g, queijo, presunto, milho, cheddar e batata palha.", image: "imagens/x-cheddar.jpg" },                 
    { id: 7, name: "X-Tudão", category: "hamburgueres", price: 13.00, desc: "Hambúrguer 150g, queijo, presunto, bacon, ovo, salsicha, milho, batata palha, alface e tomate.", image: "imagens/x-tudao.jpg" },
    { id: 8, name: "X-Big Burguer", category: "hamburgueres", price: 12.00, desc: "Hambúrguer 150g, queijo, presunto, ovo, alface, tomate e molho de mostarda e mel.", image: "imagens/x-bigburguer.jpg" },
    { id: 9, name: "X-Burguer Duplo", category: "hamburgueres", price: 12.00, desc: "2 Hambúrgueres 150g, 2 fatias de cheddar, cebola grelhada e molho barbecue.", image: "img/xutodao.png" },
    { id: 10, name: "X-Especial", category: "hamburgueres", price: 14.00, desc: "Hambúrguer 150g, frango, queijo, presunto, ovo, bacon, alface, tomate e molho barbecue.", image: "imagens/x-especial.jpg" },
    { id: 11, name: "Filé de Frango", category: "hamburgueres", price: 13.00, desc: "Filé de frango, queijo, presunto, ovo, bacon, alface, tomate e molho de alho.", image: "imagens/file-frango.jpg" },
    { id: 12, name: "Filé de Carne", category: "hamburgueres", price: 16.00, desc: "Filé de carne, queijo, presunto, ovo, bacon, alface, tomate e mostarda e mel.", image: "imagens/file-carne.jpg" },
    { id: 19, name: "Coca-Cola Lata 350ml", category: "bebidas", price: 6.00, desc: "Gelada.", image: "https://static.expressodelivery.com.br/imagens/itens/5639.jpg" },
    { id: 20, name: "Guaraná Antarctica 2L", category: "bebidas", price: 12.00, desc: "Gelado.", image: "img/guarana.jpg" },
    { id: 21, name: "Trio 01", category: "trios", price: 16.00, desc: "Hamburguer numero 10, uma batata fita pequena e um refrigerante de 200 ml.", image: "img/" },
    { id: 22, name: "Trio 02", category: "trios", price: 17.00, desc: "Hamburguer numero 17, uma batata fita pequena e um refrigerante de 200 ml.", image: "img/" },
    { id: 23, name: "Trio 03", category: "trios", price: 14.00, desc: "Cachorro Quente numero 01, uma batata fita pequena e um refrigerante de 200 ml.", image: "img/" },
    { id: 24, name: "Trio 01", category: "trios", price: 20.00, desc: "Hamburguer numero 13, uma batata fita pequena e um refrigerante de 200 ml.", image: "img/" }
  
];



const availableExtras = [
    { id: "ex1", name: "+ Bacon", price: 3.50 },
    { id: "ex2", name: "+ Queijo Cheddar Extra", price: 3.00 },
    { id: "ex3", name: "+ Filé de Frango", price: 4.50 },
    { id: "ex4", name: "+ Salsicha Extra", price: 3.00 },
    { id: "ex5", name: "+ Hambúrguer Extra", price: 4.00 },
    { id: "ex6", name: "+ Catupiry", price: 3.00 },
    { id: "ex7", name: "+ Filé de Carne", price: 5.00 }
];

let cart = [];
let selectedProductForExtras = null;

// ANIMAÇÃO DAS LETRAS DA LOGO DO CABEÇALHO
document.addEventListener("DOMContentLoaded", () => {
    const lines = document.querySelectorAll('.animated-logo .line');
    let delay = 0;

    lines.forEach(line => {
        const text = line.textContent;
        line.innerHTML = '';
        for (let char of text) {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${delay}s`;
            line.appendChild(span);
            delay += 0.05;
        }
    });

    renderProducts('todos');
});

// RENDERIZAR PRODUTOS NA TELA (CORRIGIDO PARA USAR productsGrid)
function renderProducts(category) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    const filtered = category === 'todos' 
        ? products 
        : products.filter(p => p.category === category);

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const hasExtrasOption = p.category === 'hamburgueres' || p.category === 'cachorro-quente';

        card.innerHTML = `
            <div>
                <div class="product-img"><img src="${p.image}" alt="${p.name}"></div>
                <div class="product-title">${p.name}</div>
                <div class="product-desc">${p.desc}</div>
            </div>
            <div class="product-bottom">
                <span class="product-price">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                <button class="btn-add" onclick="${hasExtrasOption ? `openExtrasModal(${p.id})` : `addToCart(${p.id}, [])`}">
                    ${hasExtrasOption ? '+' : 'Adicionar'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// FILTRAR CATEGORIAS
function filterCategory(cat, btn) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(cat);
}

// ABRIR E FECHAR MODAL DE ACRÉSCIMOS
function openExtrasModal(productId) {
    selectedProductForExtras = products.find(p => p.id === productId);
    document.getElementById('extrasModalTitle').innerText = `Acréscimos para: ${selectedProductForExtras.name}`;
    
    const list = document.getElementById('extrasList');
    list.innerHTML = '';

    availableExtras.forEach(extra => {
        const item = document.createElement('div');
        item.className = 'extra-option';
        item.innerHTML = `
            <label style="cursor:pointer;">
                <input type="checkbox" class="extra-checkbox" data-name="${extra.name}" data-price="${extra.price}">
                ${extra.name}
            </label>
            <strong>+ R$ ${extra.price.toFixed(2).replace('.', ',')}</strong>
        `;
        list.appendChild(item);
    });

    document.getElementById('extrasModal').classList.add('active');
}

function closeExtrasModal() {
    document.getElementById('extrasModal').classList.remove('active');
}

function confirmAddWithExtras() {
    const checkboxes = document.querySelectorAll('.extra-checkbox:checked');
    const selectedExtras = [];
    checkboxes.forEach(cb => {
        selectedExtras.push({
            name: cb.getAttribute('data-name'),
            price: parseFloat(cb.getAttribute('data-price'))
        });
    });

    addToCart(selectedProductForExtras.id, selectedExtras);
    closeExtrasModal();
}

// ADICIONAR ITEM AO CARRINHO
function addToCart(productId, extras = []) {
    const prod = products.find(p => p.id === productId);
    
    let extraTotal = extras.reduce((sum, e) => sum + e.price, 0);
    let finalUnitPrice = prod.price + extraTotal;

    cart.push({
        id: Date.now(),
        name: prod.name,
        price: finalUnitPrice,
        extras: extras
    });

    updateCartUI();
}

// ATUALIZAR INTERFACE DA SACOLA
function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;

    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        let extrasText = item.extras && item.extras.length > 0 
            ? `<div class="cart-item-extras">${item.extras.map(e => e.name).join(', ')}</div>` 
            : '';

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div>
                <div class="cart-item-title">${item.name}</div>
                ${extrasText}
                <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <div class="cart-item-controls">
                <button onclick="removeFromCart(${index})">&times;</button>
            </div>
        `;
        cartItems.appendChild(itemEl);
    });

    document.getElementById('cartTotal').innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCartModal() {
    document.getElementById('cartModal').classList.toggle('active');
}

// ENVIAR PEDIDO PARA O WHATSAPP
function enviarWhatsApp() {
    if (cart.length === 0) {
        alert("Sua sacola está vazia!");
        return;
    }

    const nome = document.getElementById('nomeInput').value.trim();
    if (!nome) {
        alert("Por favor, digite seu nome!");
        return;
    }

    const tipoConsumo = document.querySelector('input[name="tipoConsumo"]:checked');
    if (!tipoConsumo) {
        alert("Por favor, selecione se vai 'Comer no Local' ou 'Levar para Viagem'!");
        return;
    }

    const observacoes = document.getElementById('obsInput').value.trim();
    const pagamento = document.getElementById('pagamentoSelect').value;

    let mensagem = `*NOVO PEDIDO - EMPÓRIO DO LANCHE*\n\n`;
    mensagem += `*Cliente:* ${nome}\n`;
    mensagem += `*Opção:* ${tipoConsumo.value}\n\n`;
    mensagem += `*ITENS DO PEDIDO:*\n`;

    let total = 0;
    cart.forEach(item => {
        total += item.price;
        mensagem += `• ${item.name} (R$ ${item.price.toFixed(2).replace('.', ',')})\n`;
        if (item.extras && item.extras.length > 0) {
            item.extras.forEach(ex => {
                mensagem += `   Adicional ${ex.name}\n`;
            });
        }
    });

    mensagem += `\n*TOTAL:* R$ ${total.toFixed(2).replace('.', ',')}\n`;
    mensagem += `*Forma de Pagamento:* ${pagamento}\n`;

    if (observacoes) {
        mensagem += `*Observações:* ${observacoes}\n`;
    }

    const telefone = "5561995581705"; 
    const url = `https://api.whatsapp.com/send?phone=${telefone}&text=${encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank');
}
