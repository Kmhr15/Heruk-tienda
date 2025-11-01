const products = [
  { 
    id: 1, 
    name: "Proyector MAGCUBIC L018", 
    price: 450000, 
    image: "https://magcubic.com/cdn/shop/files/S49e23f3ef07c48478e72fa336f1097daY.webp?v=1730855935&width=700.jpg",
    description: "Proyector ideal para cine en casa,✅Resolución Nativa 1080P,✅650 Lúmenes ANSI,✅Reproduce contenido 4K,✅ENFOQUE ELECTRÓNICO,✅WiFi 6, Bluetooth 5.2, Android."
  },
  { 
    id: 2, 
    name: "Proyector Alwniet L018NTV", 
    price: 350000, 
    image: "https://m.media-amazon.com/images/I/71ZBj3l+nHL._AC_SL1500_.jpg",
    description: "Proyector ideal para cine en casa, ✅Resolución 1080P,✅400 LUMENES ANSI,✅Enfoque automático,✅Evitación automática de obstáculos,✅SISTEMA OPERATIVO Whale OS con Android."
  },
  { 
    id: 3, 
    name: "Teclado Thunderobot K78", 
    price: 110000, 
    image: "https://media.pasionmovil.com/2024/01/Thunderobot_K78-Teclado-Mecanico_2-1536x864.jpg",
    description: "✅Teclado mecánico RGB,✅Diseño del 75%,✅78 teclas,✅ideal para gamers."
  },
  { 
    id: 4, 
    name: "USB KODAK 128GB", 
    price: 60000, 
    image: "https://http2.mlstatic.com/D_Q_NP_856544-MLA84217166070_052025-F.jpg",
    description: "✅Capacidad de almacenamiento de 128GB,✅Conectividad USB 3.2/Tipo-C,✅Recomendado para transferencias de alta velocidad,✅Ligero e ideal para transportar todo tipo de archivos."
  }
];

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const checkoutBtn = document.getElementById("checkout-btn");
const productModal = document.getElementById("product-modal");
const closeProduct = document.getElementById("close-product");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");
const modalAddCart = document.getElementById("modal-add-cart");
const cartIcon = document.querySelector(".cart"); // 🛒 Carrito en el header
const notificationContainer = document.getElementById("notification-container"); // 🔔 Contenedor de notificaciones

// 🔹 Crear botón "Vaciar carrito"
const clearCartBtn = document.createElement("button");
clearCartBtn.textContent = "Vaciar carrito 🗑️";
clearCartBtn.id = "clear-cart";
cartModal.appendChild(clearCartBtn);

// 💾 FUNCIONES DE PERSISTENCIA
function loadCart() {
    const savedCart = localStorage.getItem('herukCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

function saveCart() {
    localStorage.setItem('herukCart', JSON.stringify(cart));
}

let cart = loadCart(); // ⬅️ Carga el carrito al inicio
let selectedProduct = null;

// Asegura que el carrito se actualice al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    updateCart();
});

// 🔹 Formatear precios en COP
function formatPrice(value) {
  return new Intl.NumberFormat("es-CO").format(value);
}

// 🔔 NUEVA FUNCIÓN: Mostrar notificación flotante (Toast)
function showNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;

    notificationContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10); 

    setTimeout(() => {
        toast.classList.remove('show');
        
        setTimeout(() => {
            if (notificationContainer.contains(toast)) {
                 notificationContainer.removeChild(toast);
            }
        }, 500); 
    }, 3000);
}

// 🔹 Mostrar productos
products.forEach(p => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${p.image}" alt="${p.name}" onclick="showProduct(${p.id})">
    <h3 onclick="showProduct(${p.id})" style="cursor:pointer;">${p.name}</h3>
    <p>$${formatPrice(p.price)}</p>
    <button onclick="addToCart(${p.id})">Agregar al carrito</button>
  `;
  productList.appendChild(div);
});

// 🔹 Agregar producto
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart(); // Llama a updateCart (que llama a saveCart)

  // 🔹 Animar carrito (rebote) y mostrar notificación
  cartIcon.classList.add("bounce");
  setTimeout(() => cartIcon.classList.remove("bounce"), 500);
  showNotification("Producto agregado al carrito 🛒");
}

// 🔹 Actualizar carrito
function updateCart() {
  cartCount.textContent = cart.reduce((acc, item) => acc + item.qty, 0);

  if (cart.length === 0) {
    cartItems.innerHTML = "<li>Tu carrito está vacío 🛒</li>";
    cartTotal.textContent = "0";
  } else {
      cartItems.innerHTML = "";
      cart.forEach(item => {
        const li = document.createElement("li");
        li.classList.add("cart-item");
        li.innerHTML = `
          ${item.name} - $${formatPrice(item.price)}  
          <br>
          <button onclick="changeQty(${item.id}, -1)">➖</button>
          ${item.qty}
          <button onclick="changeQty(${item.id}, 1)">➕</button>
          <button class="remove-btn">❌</button>
        `;

        // 🔹 Evento eliminar con animación
        li.querySelector(".remove-btn").addEventListener("click", () => {
          li.classList.add("fade-out");
          setTimeout(() => {
            removeItem(item.id);
            showNotification(`Se eliminó 1x ${item.name} del carrito.`);
          }, 300);
        });
        cartItems.appendChild(li);
      });

      cartTotal.textContent = formatPrice(
        cart.reduce((acc, item) => acc + item.price * item.qty, 0)
      );
  }
  
  saveCart(); // ⬅️ Guarda el carrito en localStorage después de cada cambio
}

// 🔹 Cambiar cantidad
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCart();
}

// 🔹 Eliminar producto completamente
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

// 🔹 Vaciar carrito
clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) return showNotification("El carrito ya está vacío.");
  if (confirm("¿Seguro que deseas vaciar el carrito?")) {
    cart = [];
    updateCart();
    showNotification("Carrito vaciado 🗑️");
  }
});

// 🔹 Abrir carrito
cartIcon.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
});

// 🔹 Cerrar carrito
closeCart.addEventListener("click", () => {
  cartModal.classList.add("hidden");
});


// 🛒 Finalizar compra (VERSIÓN WHATSAPP Y NOTIFICACIÓN)
checkoutBtn.addEventListener("click", () => {
    // Verificar si el carrito está vacío
    if (cart.length === 0) {
        return showNotification("Tu carrito está vacío 🛒. Agrega productos antes de finalizar la compra.");
    }

    // 1. Calcular el total y formatearlo a moneda colombiana (COP)
    const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const formattedTotal = totalAmount.toLocaleString('es-CO');

    // 2. Generar el detalle del pedido (lista de productos)
    const orderItems = cart.map(item => {
        const itemTotal = (item.price * item.qty).toLocaleString('es-CO');
        return `* ${item.qty}x ${item.name} ($${itemTotal} COP)`;
    }).join('\n'); 

    // 3. Crear el mensaje completo para WhatsApp
    const whatsappMessage = `
🛒 *NUEVO PEDIDO HERUK* 🛒

*Detalle del pedido:*
${orderItems}

*Total a pagar:* $${formattedTotal} COP

Por favor, confirma el stock, el método de pago y el envío. ¡Gracias!
`;

    // 4. Codificar el mensaje para que sea válido en la URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // 5. Definir la URL de WhatsApp
    const whatsappUrl = `https://wa.me/573013374789?text=${encodedMessage}`;

    // 6. Abrir WhatsApp y limpiar el carrito
    window.open(whatsappUrl, '_blank');
    
    showNotification("✅ ¡Pedido enviado! Revisa WhatsApp para finalizar la compra.");

    // Limpiar el carrito después del pedido
    cart = [];
    updateCart();
    cartModal.classList.add("hidden");
});


// 🔹 Mostrar detalles del producto
function showProduct(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;

  selectedProduct = p;
  modalImage.src = p.image;
  modalTitle.textContent = p.name;
  modalDescription.textContent = p.description || "Sin descripción disponible.";
  modalPrice.textContent = formatPrice(p.price);
  productModal.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // bloquea scroll
}

// 🔹 Cerrar modal producto
closeProduct.addEventListener("click", () => {
  productModal.classList.add("hidden");
  document.body.style.overflow = "auto"; // restablece scroll
});

// 🔹 Agregar al carrito desde modal
modalAddCart.addEventListener("click", () => {
  if (selectedProduct) {
    addToCart(selectedProduct.id);
    productModal.classList.add("hidden");
    document.body.style.overflow = "auto"; // restablece scroll
  }
});