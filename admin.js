// --- CREDENCIALES DE ACCESO ---
const CREDENCIALES_VALIDAS = {
    usuario: "admin",
    clave: "1234"
};

// Variable global para controlar el temporizador de actualización automática
let intervaloActualizacionAuto = null;

// --- GESTIÓN DE PEDIDOS - PANEL DE CONTROL COMPLETO CON LOGIN (admin.js) ---

document.addEventListener('DOMContentLoaded', () => {
    // Comprobar si ya existe una sesión válida previamente establecida en esta pestaña
    if (sessionStorage.getItem('admin_autenticado') === 'true') {
        mostrarPanelPrincipal();
    }
});

function procesarAutenticacion(event) {
    event.preventDefault();
    
    const usuarioIngresado = document.getElementById('username').value;
    const claveIngresada = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error-msg');

    if (usuarioIngresado === CREDENCIALES_VALIDAS.usuario && claveIngresada === CREDENCIALES_VALIDAS.clave) {
        sessionStorage.setItem('admin_autenticado', 'true');
        errorMsg.style.display = 'none';
        mostrarPanelPrincipal();
    } else {
        errorMsg.style.display = 'block';
        document.getElementById('password').value = ''; 
    }
}

function mostrarPanelPrincipal() {
    // Intercambio visual de interfaces
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-content').style.display = 'block';

    console.log("Panel de heladería enlazado. Módulos financieros protegidos en el pie.");
    
    // Ejecución de la lógica nativa del panel
    inyectarEstilosHeladeriaSeguros();
    cargarPedidos();
    configurarEscuchadoresSeguros();

    // AJUSTE: Activar la actualización automática cada 4 segundos (4000 milisegundos)
    if (!intervaloActualizacionAuto) {
        intervaloActualizacionAuto = setInterval(cargarPedidos, 4000);
        console.log("Sincronización automática en tiempo real activada (Cada 4s).");
    }
}

function cerrarSesionAdmin() {
    // AJUSTE: Limpiar el temporizador antes de destruir la sesión
    if (intervaloActualizacionAuto) {
        clearInterval(intervaloActualizacionAuto);
        intervaloActualizacionAuto = null;
    }
    sessionStorage.removeItem('admin_autenticado');
    window.location.reload(); 
}

function inyectarEstilosHeladeriaSeguros() {
    const idEstilos = 'estilos-heladeria-dinamicos';
    if (document.getElementById(idEstilos)) return;

    const estiloElemento = document.createElement('style');
    estiloElemento.id = idEstilos;
    estiloElemento.innerHTML = `
        body {
            background-color: #fffdf9 !important;
            font-family: 'Quicksand', 'Segoe UI', sans-serif !important;
        }
        h1, .admin-title {
            color: #db2777 !important;
            font-weight: bold !important;
            margin-bottom: 20px !important;
        }
        .dashboard-grid > div, .panel-columna, [id^="lista-"] {
            background-color: #fdfbf7 !important;
            border-radius: 20px !important;
            border: 2px dashed #fbcfe8 !important;
            padding: 15px !important;
            box-sizing: border-box !important;
        }
        .admin-order-card {
            position: relative !important;
            z-index: 5 !important;
        }
        .btn-adm, .btn-pago {
            cursor: pointer !important;
            position: relative !important;
            z-index: 10 !important;
            pointer-events: auto !important;
        }
        
        /* CONTENEDOR PRINCIPAL DE LA CAJA MOVIDO AL FINAL */
        .caja-diaria-contenedor {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin: 40px auto 20px auto !important;
            max-width: 800px;
            padding: 20px;
            background-color: #ffffff;
            border-radius: 20px;
            border: 2px dashed #fbcfe8;
            box-shadow: 0 4px 10px rgba(219, 39, 119, 0.02);
            clear: both;
        }
        
        .ventas-diarias-badge {
            background: linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%);
            border: 2px solid #fbcfe8;
            border-radius: 15px;
            padding: 12px 25px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-size: 1.2rem;
            font-weight: bold;
            color: #be185d;
            box-shadow: 0 4px 6px rgba(219, 39, 119, 0.05);
            width: fit-content;
            margin: 0 auto;
        }

        .desglose-pagos-fila {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            justify-content: center;
        }

        .badge-metodo {
            flex: 1;
            max-width: 220px;
            min-width: 160px;
            padding: 10px 14px;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }
        .badge-efectivo {
            background-color: #e8f5e9;
            border: 1px solid #a5d6a7;
            color: #1b5e20;
        }
        .badge-transferencia {
            background-color: #e1f5fe;
            border: 1px solid #90caf9;
            color: #01579b;
        }
        .badge-tarjeta {
            background-color: #f3e5f5;
            border: 1px solid #ce93d8;
            color: #4a148c;
        }

        .payment-box {
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 10px;
            margin-top: 10px;
            text-align: center;
        }
        .payment-title {
            font-size: 0.8rem;
            font-weight: bold;
            color: #475569;
            margin-bottom: 6px;
            display: block;
        }
        .payment-options {
            display: flex;
            gap: 4px;
        }
        .btn-pago {
            flex: 1;
            border: 1px solid #cbd5e1;
            background-color: #f8fafc;
            padding: 6px 4px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: bold;
            color: #64748b;
            transition: all 0.2s ease;
        }
        .btn-pago.active-efectivo {
            background-color: #dcfce7 !important;
            border-color: #4ade80 !important;
            color: #15803d !important;
        }
        .btn-pago.active-transferencia {
            background-color: #e0f2fe !important;
            border-color: #38bdf8 !important;
            color: #0369a1 !important;
        }
        .btn-pago.active-tarjeta {
            background-color: #f3e8ff !important;
            border-color: #c084fc !important;
            color: #6b21a8 !important;
        }
    `;
    document.head.appendChild(estiloElemento);
}

function cargarPedidos() {
    // Si no está autenticado, frenar ejecuciones en segundo plano
    if (sessionStorage.getItem('admin_autenticado') !== 'true') return;

    try {
        const pedidos = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
        const historial = JSON.parse(localStorage.getItem('historial_pedidos')) || [];
        
        const listaPendiente = document.getElementById('lista-pendiente');
        const listaPreparando = document.getElementById('lista-preparando');
        const listaEntregado = document.getElementById('lista-entregado');
        
        const countPendiente = document.getElementById('count-pendiente');
        const countPreparando = document.getElementById('count-preparando');
        const countEntregado = document.getElementById('count-entregado');

        if (listaPendiente) listaPendiente.innerHTML = '';
        if (listaPreparando) listaPreparando.innerHTML = '';
        if (listaEntregado) listaEntregado.innerHTML = '';

        let cPendiente = 0, cPreparando = 0, cEntregado = 0;
        
        let totalVentasDelDia = 0;
        let recaudadoEfectivo = 0;
        let recaudadoTransferencia = 0;
        let recaudadoTarjeta = 0;

        historial.forEach(pedidoArchivado => {
            let totalPedidoArchivado = 0;
            if (pedidoArchivado.productos && Array.isArray(pedidoArchivado.productos)) {
                pedidoArchivado.productos.forEach(item => {
                    let precioNum = 0;
                    if (item.precio) {
                        precioNum = typeof item.precio === 'string' 
                            ? parseInt(item.precio.replace(/\./g, '').replace('$', '')) || 0 
                            : item.precio;
                    }
                    totalPedidoArchivado += precioNum;
                });
            }
            totalVentasDelDia += totalPedidoArchivado;
            const metodo = pedidoArchivado.metodo_pago || 'efectivo';
            if (metodo === 'efectivo') recaudadoEfectivo += totalPedidoArchivado;
            else if (metodo === 'transferencia') recaudadoTransferencia += totalPedidoArchivado;
            else if (metodo === 'tarjeta') recaudadoTarjeta += totalPedidoArchivado;
        });

        pedidos.forEach(pedido => {
            let totalPedido = 0;
            let itemsHTML = '';

            if (pedido.productos && Array.isArray(pedido.productos)) {
                pedido.productos.forEach(item => {
                    let precioNum = 0;
                    if (item.precio) {
                        if (typeof item.precio === 'string') {
                            precioNum = parseInt(item.precio.replace(/\./g, '').replace('$', '')) || 0;
                        } else if (typeof item.precio === 'number') {
                            precioNum = item.precio;
                        }
                    }
                    totalPedido += precioNum;

                    itemsHTML += `
                        <li style="padding: 6px 0; border-bottom: 1px dashed #fbcfe8; list-style: none; font-size: 0.95rem; color: #4c1d95;">
                            🍦 <strong>${item.producto || 'Heladito'}</strong> <span style="color: #db2777; font-weight: bold;">(${item.precio || '$0'})</span>
                            ${item.nota ? `<div class="admin-note-box" style="background-color: #fffbeb; border-left: 4px solid #f59e0b; padding: 6px; margin-top: 4px; border-radius: 6px; font-size: 0.85rem; color: #d97706;">✨ <strong>Nota:</strong> ${item.nota}</div>` : ''}
                        </li>
                    `;
                });
            }

            const card = document.createElement('div');
            const estadoActual = pedido.estado || 'pendiente';
            
            let backgroundPastel = '#fdf2f8'; 
            let borderColorPastel = '#fbcfe8';
            let badgeColor = '#f472b6';
            
            if (estadoActual === 'preparando') {
                backgroundPastel = '#fefce8'; 
                borderColorPastel = '#fef08a';
                badgeColor = '#eab308';
            } else if (estadoActual === 'entregado') {
                backgroundPastel = '#f0fdf4'; 
                borderColorPastel = '#bbf7d0';
                badgeColor = '#22c55e';
                
                totalVentasDelDia += totalPedido;
                
                const metodo = pedido.metodo_pago || 'efectivo';
                if (metodo === 'efectivo') {
                    recaudadoEfectivo += totalPedido;
                } else if (metodo === 'transferencia') {
                    recaudadoTransferencia += totalPedido;
                } else if (metodo === 'tarjeta') {
                    recaudadoTarjeta += totalPedido;
                }
            }
            
            card.className = `admin-order-card ${estadoActual}`;
            card.style.cssText = `
                background-color: ${backgroundPastel};
                border: 2px solid ${borderColorPastel};
                border-radius: 16px;
                padding: 14px;
                margin-bottom: 16px;
                box-shadow: 0 4px 6px -1px rgba(0,0,0,0.03);
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            `;
            
            let accionesHTML = '';
            const baseBtnStyle = "border: none; padding: 10px 14px; border-radius: 20px; font-weight: bold; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 0.85rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); flex: 1;";
            let metodoPagoHTML = '';

            if (estadoActual === 'pendiente') {
                cPendiente++;
                accionesHTML = `
                    <button class="btn-adm btn-next" data-accion="cocinar" data-id="${pedido.id}" style="${baseBtnStyle} background-color: #f472b6; color: white;">🍓 Preparar</button>
                    <button class="btn-adm btn-delete" data-accion="cancelar" data-id="${pedido.id}" style="${baseBtnStyle} background-color: #e2e8f0; color: #64748b;">🗑️ Cancelar</button>
                `;
            } else if (estadoActual === 'preparando') {
                cPreparando++;
                accionesHTML = `
                    <button class="btn-adm btn-done" data-accion="entregar" data-id="${pedido.id}" style="${baseBtnStyle} background-color: #4ade80; color: white;">🍧 Despachar</button>
                    <button class="btn-adm btn-delete" data-accion="cancelar" data-id="${pedido.id}" style="${baseBtnStyle} background-color: #e2e8f0; color: #64748b;">🗑️ Cancelar</button>
                `;
            } else if (estadoActual === 'entregado') {
                cEntregado++;
                accionesHTML = `
                    <button class="btn-adm btn-archive" data-accion="archivar" data-id="${pedido.id}" style="${baseBtnStyle} width: 100%; background-color: #cbd5e1; color: #475569;">✨ Guardar en Historial</button>
                `;

                const mPago = pedido.metodo_pago || 'efectivo';
                metodoPagoHTML = `
                    <div class="payment-box">
                        <span class="payment-title">💵 MÉTODO DE PAGO</span>
                        <div class="payment-options">
                            <button class="btn-pago ${mPago === 'efectivo' ? 'active-efectivo' : ''}" data-id="${pedido.id}" data-pago="efectivo">💵 Efectivo</button>
                            <button class="btn-pago ${mPago === 'transferencia' ? 'active-transferencia' : ''}" data-id="${pedido.id}" data-pago="transferencia">📲 Transf.</button>
                            <button class="btn-pago ${mPago === 'tarjeta' ? 'active-tarjeta' : ''}" data-id="${pedido.id}" data-pago="tarjeta">💳 Tarjeta</button>
                        </div>
                    </div>
                `;
            }

            let tiemposHTML = `<div style="font-size: 0.75rem; color: #6b7280; display: flex; flex-direction: column; gap: 2px; margin-top: 4px;">
                <span>📝 <b>Pedido:</b> ${pedido.fecha || 'Reciente'}</span>`;
            
            if (pedido.hora_preparando) {
                tiemposHTML += `<span style="color: #b45309;">👨‍🍳 <b>En Cocina:</b> ${pedido.hora_preparando}</span>`;
            }
            if (pedido.hora_despachado) {
                tiemposHTML += `<span style="color: #15803d;">🍧 <b>Despachado:</b> ${pedido.hora_despachado}</span>`;
            }
            tiemposHTML += `</div>`;

            card.innerHTML = `
                <div class="admin-order-header" style="display: flex; flex-direction: column; gap: 4px; padding-bottom: 8px; border-bottom: 2px dashed ${borderColorPastel};">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="background-color: ${badgeColor}; color: white; padding: 4px 12px; border-radius: 12px; font-weight: bold; font-size: 0.9rem;">
                            🏠 Mesa: ${pedido.mesa || 'N/A'}
                        </span>
                        <span style="color: #701a75; font-size: 0.8rem; font-weight: bold; background-color: rgba(255,255,255,0.6); padding: 2px 8px; border-radius: 8px;">
                            📌 ${pedido.tipo || 'Local'}
                        </span>
                    </div>
                    ${tiemposHTML}
                </div>
                
                <ul class="admin-order-products" style="margin: 10px 0; padding: 0;">
                    ${itemsHTML}
                </ul>
                
                <div style="font-weight: 800; margin: 12px 0 8px 0; text-align: right; color: #be185d; font-size: 1.1rem; background-color: white; padding: 4px 10px; border-radius: 8px; display: inline-block; float: right; border: 1px solid #fbcfe8;">
                    Total: $${totalPedido.toLocaleString('es-CO')}
                </div>
                <div style="clear: both;"></div>
                
                ${metodoPagoHTML}
                
                <div class="admin-actions" style="display: flex; gap: 8px; margin-top: 10px;">
                    ${accionesHTML}
                </div>
            `;

            if (estadoActual === 'preparando' && listaPreparando) {
                listaPreparando.appendChild(card);
            } else if (estadoActual === 'entregado' && listaEntregado) {
                listaEntregado.appendChild(card);
            } else if (listaPendiente) {
                listaPendiente.appendChild(card);
            }
        });

        if (countPendiente) countPendiente.textContent = cPendiente;
        if (countPreparando) countPreparando.textContent = cPreparando;
        if (countEntregado) countEntregado.textContent = cEntregado;

        renderizarModuloCajaAlFinal(totalVentasDelDia, recaudadoEfectivo, recaudadoTransferencia, recaudadoTarjeta);

    } catch (error) {
        console.error("Error al renderizar la vitrina de helados:", error);
    }
}

function renderizarModuloCajaAlFinal(total, efectivo, transferencia, tarjeta) {
    let contenedorCaja = document.getElementById('modulo-caja-principal');
    
    if (!contenedorCaja) {
        contenedorCaja = document.createElement('div');
        contenedorCaja.id = 'modulo-caja-principal';
        contenedorCaja.className = 'caja-diaria-contenedor';
        document.body.appendChild(contenedorCaja);
    }
    
    if (contenedorCaja) {
        contenedorCaja.innerHTML = `
            <div class="ventas-diarias-badge">
                💰 VENTAS COMPLETADAS HOY: $${total.toLocaleString('es-CO')}
            </div>
            <div class="desglose-pagos-fila">
                <div class="badge-metodo badge-efectivo">
                    💵 Efectivo: $${efectivo.toLocaleString('es-CO')}
                </div>
                <div class="badge-metodo badge-transferencia">
                    📲 Transf: $${transferencia.toLocaleString('es-CO')}
                </div>
                <div class="badge-metodo badge-tarjeta">
                    💳 Tarjeta: $${tarjeta.toLocaleString('es-CO')}
                </div>
            </div>
        `;
    }
}

function configurarEscuchadoresSeguros() {
    document.onclick = (e) => {
        const botonPago = e.target.closest('.btn-pago');
        if (botonPago) {
            e.preventDefault();
            const id = botonPago.getAttribute('data-id');
            const tipoPago = botonPago.getAttribute('data-pago');
            seleccionarMetodoPago(id, tipoPago);
            return;
        }

        const boton = e.target.closest('.btn-adm');
        if (!boton) return;

        e.preventDefault();
        const id = boton.getAttribute('data-id');
        const accion = boton.getAttribute('data-accion');

        const ahora = new Date();
        const horaActual = ahora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });

        if (accion === 'cocinar') {
            modificarEstadoYTiempoPedido(id, 'preparando', { hora_preparando: horaActual });
        } else if (accion === 'entregar') {
            modificarEstadoYTiempoPedido(id, 'entregado', { hora_despachado: horaActual, metodo_pago: 'efectivo' });
        } else if (accion === 'archivar') {
            let pedidos = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
            let historial = JSON.parse(localStorage.getItem('historial_pedidos')) || [];
            
            const pedidoAArchivar = pedidos.find(p => String(p.id) === String(id));
            if (pedidoAArchivar) {
                historial.push(pedidoAArchivar); 
                pedidos = pedidos.filter(p => String(p.id) !== String(id)); 
                
                localStorage.setItem('pedidos_sistema', JSON.stringify(pedidos));
                localStorage.setItem('historial_pedidos', JSON.stringify(historial));
                cargarPedidos();
            }
        } else if (accion === 'cancelar') {
            if (confirm("¿Deseas cancelar definitivamente esta orden y sacarla de la vitrina? (No se sumará a las ventas)")) {
                let pedidos = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
                pedidos = pedidos.filter(p => String(p.id) !== String(id));
                localStorage.setItem('pedidos_sistema', JSON.stringify(pedidos));
                cargarPedidos();
            }
        }
    };
}

function seleccionarMetodoPago(id, tipoPago) {
    let pedidos = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
    pedidos = pedidos.map(p => {
        if (String(p.id) === String(id)) p.metodo_pago = tipoPago;
        return p;
    });
    localStorage.setItem('pedidos_sistema', JSON.stringify(pedidos));
    cargarPedidos();
}

function modificarEstadoYTiempoPedido(id, nuevoEstado, datosTiempo) {
    let pedidos = JSON.parse(localStorage.getItem('pedidos_sistema')) || [];
    pedidos = pedidos.map(p => {
        if (String(p.id) === String(id)) {
            p.estado = nuevoEstado;
            return { ...p, ...datosTiempo };
        }
        return p;
    });
    localStorage.setItem('pedidos_sistema', JSON.stringify(pedidos));
    cargarPedidos();
}

window.cargarPedidos = cargarPedidos;