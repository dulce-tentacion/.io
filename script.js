document.addEventListener('DOMContentLoaded', () => {
    let carrito = [];

    // --- 1. LÓGICA DE TABS (PESTAÑAS) ---
    const tabButtons = document.querySelectorAll('.menu-tab-trigger');
    const categoryPanels = document.querySelectorAll('.category-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            categoryPanels.forEach(panel => panel.classList.remove('active'));
            
            button.classList.add('active');
            const target = button.getAttribute('data-target');
            const targetPanel = document.getElementById(target);
            
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // --- 2. LÓGICA DE PRODUCTOS Y APERTURA DE MODAL ---
    const modal = document.getElementById('order-modal');
    const flavorSelect = document.getElementById('flavor-select');
    const flavorContainer = document.getElementById('flavor-container');
    
    const juiceFlavorContainer = document.getElementById('juice-flavor-container');
    const juiceFlavorSelect = document.getElementById('juice-flavor-select');

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.clickable') || e.target.closest('.product-card');
        
        if (card && modal) {
            const productName = card.getAttribute('data-product') || '';
            const productPrice = card.getAttribute('data-price') || '$0';
            
            const nameDisplay = document.getElementById('product-selected-name');
            if (nameDisplay) nameDisplay.textContent = `${productName} (${productPrice})`;
            
            const hiddenName = document.getElementById('hidden-product-name');
            if (hiddenName) hiddenName.value = productName;
            
            const hiddenPrice = document.getElementById('hidden-product-price');
            if (hiddenPrice) hiddenPrice.value = productPrice;
            
            const esGuanabanazo = productName.includes('Guanabanazo');
            const esOblea = productName.includes('Oblea');
            
            if (flavorContainer && flavorSelect) {
                if (esGuanabanazo || esOblea) {
                    flavorContainer.style.display = 'block';
                    flavorSelect.innerHTML = esGuanabanazo 
                        ? `<option value="Salsa de Mora">Salsa de Mora</option><option value="Lecherita">Lecherita</option>`
                        : `<option value="Arequipe">Arequipe</option><option value="Nutella">Nutella</option>`;
                } else {
                    flavorContainer.style.display = 'none';
                }
            }

            const esJugo = productName.includes('Jugo');
            if (juiceFlavorContainer) {
                if (esJugo) {
                    juiceFlavorContainer.style.display = 'block';
                } else {
                    juiceFlavorContainer.style.display = 'none';
                }
            }
            
            modal.style.display = 'flex';
        }

        if (e.target.classList.contains('close-btn') || e.target === modal) {
            if (modal) modal.style.display = 'none';
        }
    });

    // --- 3. FUNCIONES DEL CARRITO (RENDERIZAR) ---
    window.renderizarCarrito = () => {
        const list = document.getElementById('cart-items-list');
        const cartCount = document.getElementById('cart-count');
        const cartTotalDisplay = document.getElementById('cart-total');
        
        if (cartCount) cartCount.innerText = PatternCount = carrito.length;
        if (!list) return;

        if (carrito.length === 0) {
            list.innerHTML = `<p style="padding: 10px; color: #666; text-align: center;">El carrito está vacío.</p>`;
            if (cartTotalDisplay) cartTotalDisplay.innerText = "";
        } else {
            let total = 0;
            list.innerHTML = carrito.map((item, index) => {
                const precioNum = parseInt(item.precio.replace(/\./g, '').replace('$', ''));
                total += precioNum;

                return `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <strong>${item.producto}</strong> - ${item.precio}<br>
                            <small>Mesa: ${item.mesa} | ${item.tipo}</small>
                            ${item.nota ? `<br><small class="cart-item-note" style="color: #ea580c; font-weight: 500;">📝 Nota: ${item.nota}</small>` : ''}
                        </div>
                        <button onclick="window.eliminarProducto(${index})" class="delete-item-btn">✕</button>
                    </div>
                `;
            }).join('');
            
            if (cartTotalDisplay) {
                cartTotalDisplay.innerText = `Total a pagar: $${total.toLocaleString('es-CO')}`;
            }
        }
    };

    window.eliminarProducto = (index) => {
        carrito.splice(index, 1);
        renderizarCarrito();
    };

    // --- 4. AÑADIR PRODUCTO AL PEDIDO (FORMULARIO) ---
    const orderForm = document.getElementById('realizar-pedido-form');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombreBase = document.getElementById('hidden-product-name').value;
            const precioRaw = document.getElementById('hidden-product-price').value;
            const mesa = document.getElementById('cust-mesa').value;
            const tipo = document.getElementById('tipo-pedido').value;
            const nota = document.getElementById('cust-note').value;
            const extraCheck = document.getElementById('extra-topping-check');
            
            if (!mesa) return alert("Por favor ingresa el número de mesa");

            let precioBase = parseInt(precioRaw.replace(/\./g, '').replace('$', ''));
            let nombreFinal = nombreBase;

            if (flavorContainer && flavorContainer.style.display !== 'none' && flavorSelect) {
                nombreFinal += ` (${flavorSelect.value})`;
                if (extraCheck && extraCheck.checked) {
                    precioBase += 500;
                    nombreFinal += " + Ambas opciones";
                }
            }

            if (juiceFlavorContainer && juiceFlavorContainer.style.display !== 'none' && juiceFlavorSelect) {
                nombreFinal += ` de ${juiceFlavorSelect.value}`;
            }

            carrito.push({
                producto: nombreFinal,
                precio: '$' + precioBase.toLocaleString('es-CO'),
                nota: nota,
                mesa: mesa,
                tipo: tipo
            });

            alert(`¡"${nombreFinal}" agregado al pedido!`);
            modal.style.display = 'none';
            
            document.getElementById('cust-note').value = '';
            if (extraCheck) extraCheck.checked = false;
            
            renderizarCarrito();
        });
    }

    // --- 5. MODAL DEL CARRITO Y CONFIRMACIÓN LOCAL ENLAZADA ---
    const cartModal = document.getElementById('cart-modal');
    const viewCartBtn = document.getElementById('view-cart-btn');
    const closeCartBtn = document.querySelector('.close-cart-btn');
    const confirmBtn = document.getElementById('confirm-all-btn');

    viewCartBtn?.addEventListener('click', () => {
        renderizarCarrito();
        if (cartModal) cartModal.style.display = 'flex';
    });

    closeCartBtn?.addEventListener('click', () => {
        if (cartModal) cartModal.style.display = 'none';
    });

    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) cartModal.style.display = 'none';
        });
    }

    // CONFIRMACIÓN ACTUALIZADA CON FECHA Y HORA COMPLETAS
    confirmBtn?.addEventListener('click', () => {
        if (carrito.length === 0) return alert("El carrito está vacío.");

        // Captura de tiempo con formato colombiano (DD/MM/AAAA - HH:MM p.m.)
        const ahora = new Date();
        const fechaFormateada = ahora.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const horaFormateada = ahora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });
        
        const fechaYHoraCompleta = `${fechaFormateada} - ${horaFormateada}`;

        const nuevoPedido = {
            id: Date.now(),
            mesa: carrito[0].mesa,
            tipo: carrito[0].tipo,
            productos: [...carrito],
            estado: "pendiente",
            fecha: fechaYHoraCompleta // Guarda la combinación de fecha y hora
        };

        try {
            const pedidosActuales = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
            pedidosActuales.push(nuevoPedido);
            localStorage.setItem('pedidos_sistema', JSON.stringify(pedidosActuales));

            alert(`¡Pedido de la Mesa ${nuevoPedido.mesa} enviado correctamente al sistema!`);
            
            carrito = [];
            renderizarCarrito();
            if (cartModal) cartModal.style.display = 'none';

        } catch (error) {
            console.error("Error crítico al despachar el pedido:", error);
            alert("Hubo un percance guardando el pedido localmente.");
        }
    });
});