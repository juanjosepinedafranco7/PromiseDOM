const users = [
    { id: 1, name: "Laura Gómez", email: "laura@email.com", city: "Medellín" },
    { id: 2, name: "Carlos Ruiz", email: "carlos@email.com", city: "Bogotá" },
    { id: 3, name: "Sofía Martínez", email: "sofia@email.com", city: "Cali" },
    { id: 4, name: "Andrés López", email: "andres@email.com", city: "Barranquilla" },
    { id: 5, name: "Valentina Torres", email: "valentina@email.com", city: "Cartagena" }
];

const products = [
    { id: 101, userId: 1, name: "Laptop", price: 3500, status: "Enviado" },
    { id: 102, userId: 1, name: "Mouse Gamer", price: 150, status: "Entregado" },
    { id: 103, userId: 2, name: "Teclado Mecánico", price: 280, status: "En proceso" },
    { id: 104, userId: 3, name: "Monitor 24pulgadas", price: 900, status: "Entregado" },
    { id: 105, userId: 3, name: "Base Refrigerante", price: 120, status: "Enviado" },
    { id: 106, userId: 4, name: "Audífonos Bluetooth", price: 200, status: "Cancelado" }
];

function buscarUsuario(id) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let usuario = users.find(function(u) { return u.id === id; });
            if (usuario) {
                resolve(usuario);
            } else {
                reject("No existe usuario con ID: " + id);
            }
        }, 1500);
    });
}

function buscarProductos(userId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let productos = products.filter(function(p) { return p.userId === userId; });
            resolve(productos);
        }, 1500);
    });
}

document.getElementById("searchBtn").addEventListener("click", function() {
    let userId = parseInt(document.getElementById("userId").value);
    let resultado = document.getElementById("results");
    let boton = document.getElementById("searchBtn");
    
    if (!userId) {
        resultado.innerHTML = "<p style='color:red'>Escribe un ID válido</p>";
        return;
    }
    
    resultado.innerHTML = "<p>Cargando...</p>";
    boton.disabled = true;
    
    buscarUsuario(userId)
        .then(function(usuario) {
            resultado.innerHTML = `
                <div style="border-left:4px solid green;padding:10px;margin:10px 0;background:#f0f0f0">
                    <h3>👤 Usuario</h3>
                    <p><b>Nombre:</b> ${usuario.name}</p>
                    <p><b>Email:</b> ${usuario.email}</p>
                    <p><b>Ciudad:</b> ${usuario.city}</p>
                </div>
            `;
            return buscarProductos(usuario.id);
        })
        .then(function(productos) {
            // Mostrar productos
            let html = "<h3>📦 Productos:</h3>";
            for (let i = 0; i < productos.length; i++) {
                let p = productos[i];
                html += `
                    <div style="background:#e3f2fd;padding:10px;margin:5px 0;border-radius:5px">
                        <p><b>${p.name}</b> - $${p.price}</p>
                        <p>Estado: ${p.status}</p>
                    </div>
                `;
            }
            resultado.innerHTML += html;
            
            if (productos.length > 0) {
                let ultimo = productos[productos.length - 1];
                resultado.innerHTML += `
                    <div style="border:2px solid green;padding:10px;margin:10px 0;background:#e8f5e9">
                        <h3>🛒 Última compra</h3>
                        <p><b>${ultimo.name}</b> - $${ultimo.price}</p>
                        <p>Estado: ${ultimo.status}</p>
                    </div>
                `;
            }
        })
        .catch(function(error) {
            resultado.innerHTML = `<p style="color:red">❌ Error: ${error}</p>`;
        })
        .finally(function() {
            boton.disabled = false;
        });
});