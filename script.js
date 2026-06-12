let dinero = 0;
let dia = 1;
let diasTotales = 20;
 
let comida = 100;
let hambre = 0;
let salud = 100;
 
let rol = "";
let sueldoDiario = 0;
 
let precioPan = 5;
let precioLeche = 8;
let precioFrutas = 10;
let precioVerduras = 12;
let precioCarne = 20;
 
let mercaderia = 0;
 
let empleado = true;
let diasBuscandoTrabajo = 0;
let diasParaConseguirTrabajo = 0;
 
// Selección de rol al inicio (pantalla de bienvenida)
function seleccionarRol(opcion) {
    if (opcion === "ciudadano") {
        rol = "Ciudadano"; dinero = 25; sueldoDiario = 5;
    } else if (opcion === "comerciante") {
        rol = "Comerciante"; dinero = 30; sueldoDiario = 10;
    } else if (opcion === "granjero") {
        rol = "Granjero"; dinero = 40; sueldoDiario = 15;
    } else if (opcion === "inspector") {
        rol = "Inspector"; dinero = 50; sueldoDiario = 20;
    }
 
    document.getElementById("pantallaRol").style.display = "none";
    document.getElementById("pantallaJuego").style.display = "block";
    actualizar();
}
 
// Selección de nuevo rol tras despido (modal)
function seleccionarNuevoRol(opcion) {
    if (opcion === "ciudadano") {
        rol = "Ciudadano"; sueldoDiario = 5;
    } else if (opcion === "comerciante") {
        rol = "Comerciante"; sueldoDiario = 10;
    } else if (opcion === "granjero") {
        rol = "Granjero"; sueldoDiario = 15;
    } else if (opcion === "inspector") {
        rol = "Inspector"; sueldoDiario = 20;
    }
 
    document.getElementById("modalTrabajo").style.display = "none";
    document.getElementById("evento").textContent = "💼 ¡Conseguiste trabajo como " + rol + "!";
    actualizar();
}
 
function actualizar() {
    document.getElementById("dinero").textContent = dinero;
    document.getElementById("dia").textContent = dia;
    document.getElementById("diasTotales").textContent = diasTotales;
    document.getElementById("rol").textContent = rol;
    document.getElementById("salario").textContent = sueldoDiario;
    document.getElementById("comida").textContent = comida;
    document.getElementById("hambre").textContent = hambre;
    document.getElementById("salud").textContent = salud;
    document.getElementById("mercaderia").textContent = mercaderia;
    document.getElementById("precioPan").textContent = precioPan;
    document.getElementById("precioLeche").textContent = precioLeche;
    document.getElementById("precioFrutas").textContent = precioFrutas;
    document.getElementById("precioVerduras").textContent = precioVerduras;
    document.getElementById("precioCarne").textContent = precioCarne;
 
    let estadoEmpleo = document.getElementById("estadoEmpleo");
    if (empleado) {
        estadoEmpleo.textContent = "✅ Empleado";
        estadoEmpleo.style.color = "#1b5e20";
    } else {
        let diasRestantes = diasParaConseguirTrabajo - diasBuscandoTrabajo;
        estadoEmpleo.textContent = "❌ Desempleado (conseguís trabajo en " + diasRestantes + " día/s)";
        estadoEmpleo.style.color = "#b71c1c";
    }
}
 
function comprar(nombre, precio) {
    if (dinero < precio) { alert("❌ No te alcanza el dinero."); return; }
    dinero -= precio;
    if (nombre === "Pan") comida += 5;
    if (nombre === "Leche") comida += 10;
    if (nombre === "Frutas") comida += 15;
    if (nombre === "Verduras") comida += 15;
    if (nombre === "Carne") comida += 20;
    actualizar();
}
 
function comprarMercaderia() {
    if (dinero < 10) { alert("❌ No te alcanza el dinero."); return; }
    dinero -= 10;
    mercaderia++;
    actualizar();
}
 
function venderMercaderia() {
    if (mercaderia <= 0) { alert("❌ No tenés mercadería."); return; }
    let ganancia = rol === "Comerciante" ? 25 : 15;
    dinero += ganancia;
    mercaderia--;
    actualizar();
}
 
function siguienteDia() {
    dia++;
 
    if (!empleado) {
        diasBuscandoTrabajo++;
        if (diasBuscandoTrabajo >= diasParaConseguirTrabajo) {
            empleado = true;
            diasBuscandoTrabajo = 0;
            diasParaConseguirTrabajo = 0;
            // Mostrar modal para elegir nuevo trabajo
            document.getElementById("modalTrabajo").style.display = "flex";
        } else {
            document.getElementById("evento").textContent =
                "🔍 Buscando trabajo... (" + diasBuscandoTrabajo + "/" + diasParaConseguirTrabajo + " días)";
        }
    } else {
        dinero += sueldoDiario;
 
        let evento = Math.floor(Math.random() * 10);
 
        if (evento === 0) {
            document.getElementById("evento").textContent = "✅ Feria Franca: los precios bajan.";
            precioPan = Math.max(1, precioPan - 1);
            precioLeche = Math.max(1, precioLeche - 1);
            precioFrutas = Math.max(1, precioFrutas - 1);
            precioVerduras = Math.max(1, precioVerduras - 1);
            precioCarne = Math.max(1, precioCarne - 2);
        } else if (evento === 1) {
            document.getElementById("evento").textContent = "📈 Aumenta el costo de vida.";
            precioPan += 1; precioLeche += 1; precioFrutas += 1; precioVerduras += 1; precioCarne += 2;
        } else if (evento === 2) {
            document.getElementById("evento").textContent = "⚖️ Inspector municipal controla las balanzas.";
        } else if (evento === 3) {
            document.getElementById("evento").textContent = "🥩 La Frigorífica intenta monopolizar la carne.";
            precioCarne += 5;
        } else if (evento === 4) {
            document.getElementById("evento").textContent = "🌧️ Mala cosecha. Frutas y verduras aumentan.";
            precioFrutas += 5; precioVerduras += 5;
        } else if (evento === 5) {
            document.getElementById("evento").textContent = "🚢 Llegó un barco con mercadería. Los precios bajan.";
            precioPan = Math.max(1, precioPan - 2);
            precioLeche = Math.max(1, precioLeche - 2);
            precioFrutas = Math.max(1, precioFrutas - 2);
        } else if (evento === 6) {
            document.getElementById("evento").textContent = "🐄 Enfermedad en el ganado. La carne aumenta.";
            precioCarne += 10;
        } else if (evento === 7) {
            document.getElementById("evento").textContent = "💰 Aumento salarial. Tu salario sube.";
            sueldoDiario += 2;
        } else if (evento === 8) {
            document.getElementById("evento").textContent = "🚨 ¡Te despidieron! Tenés que buscar trabajo...";
            empleado = false;
            diasBuscandoTrabajo = 0;
            diasParaConseguirTrabajo = Math.random() < 0.5 ? 1 : 2;
            alert("🚨 ¡Fuiste despedido!\n\nVas a estar " + diasParaConseguirTrabajo + " día(s) sin sueldo.\nDespués podrás elegir un nuevo trabajo.");
        } else {
            document.getElementById("evento").textContent = "☀️ Día tranquilo en el barrio.";
        }
    }
 
    // Consumo diario
    comida -= 40;
    if (comida < 0) { hambre += Math.abs(comida); comida = 0; }
    if (hambre >= 20) salud -= 5;
    if (hambre >= 40) salud -= 10;
    if (hambre >= 60) salud -= 15;
    if (salud < 0) salud = 0;
 
    actualizar();
 
    if (salud === 0) {
        alert("💀 MORISTE DE HAMBRE\n\n❌ PERDISTE LA PARTIDA\n\nLlegaste al día " + dia);
        location.reload();
        return;
    }
 
    if (dia > diasTotales) {
        let puntuacion = dinero + salud + Math.floor(comida / 2);
        alert(
            "🏆 ¡SOBREVIVISTE LOS 20 DÍAS!\n\n" +
            "👤 Rol final: " + rol +
            "\n💰 Dinero: $" + dinero +
            "\n❤️ Salud: " + salud +
            "\n🍗 Comida: " + comida +
            "\n📦 Mercadería: " + mercaderia +
            "\n\n⭐ Puntuación: " + puntuacion
        );
        location.reload();
    }
}
 
