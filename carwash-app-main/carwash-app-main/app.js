
// =====================
// DATOS
// =====================

let clientes = [];
let autos = [];
let empleados = [];
let reservas = [];

// =====================
// LOCALSTORAGE
// =====================

function guardarDatos() {
    localStorage.setItem("clientes", JSON.stringify(clientes));
    localStorage.setItem("autos", JSON.stringify(autos));
    localStorage.setItem("empleados", JSON.stringify(empleados));
    localStorage.setItem("reservas", JSON.stringify(reservas));
}

function cargarDatos() {
    clientes = JSON.parse(localStorage.getItem("clientes")) || [];
    autos = JSON.parse(localStorage.getItem("autos")) || [];
    empleados = JSON.parse(localStorage.getItem("empleados")) || [];
    reservas = JSON.parse(localStorage.getItem("reservas")) || [];

    mostrarClientes();
    mostrarAutos();
    mostrarEmpleados();
    mostrarReservas();

    actualizarSelectClientes();
    actualizarSelectClientesReserva();
    actualizarSelectAutos();
    actualizarSelectEmpleados();
}

// =====================
// INICIO
// =====================

window.onload = function () {
    cargarDatos();
    mostrarSeccion("clientes");
};

// =====================
// NAVEGACIÓN
// =====================

function mostrarSeccion(id) {
    let secciones = document.querySelectorAll(".seccion");
    secciones.forEach(s => s.style.display = "none");
    document.getElementById(id).style.display = "block";
}

// =====================
// CLIENTES (CRUD)
// =====================

function agregarCliente() {
    let nombre = document.getElementById("nombreCliente").value;
    if (!nombre) return;

    clientes.push(nombre);

    document.getElementById("nombreCliente").value = "";

    mostrarClientes();
    actualizarSelectClientes();
    actualizarSelectClientesReserva();

    guardarDatos();
}

function mostrarClientes() {
    let lista = document.getElementById("listaClientes");
    lista.innerHTML = "";

    clientes.forEach((c, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${c}
            <button onclick="editarCliente(${index})">✏️</button>
            <button onclick="eliminarCliente(${index})">🗑️</button>
        `;

        lista.appendChild(li);
    });
}

function editarCliente(index) {
    let nuevo = prompt("Editar cliente:", clientes[index]);
    if (!nuevo) return;

    clientes[index] = nuevo;

    mostrarClientes();
    actualizarSelectClientes();
    actualizarSelectClientesReserva();

    guardarDatos();
}

function eliminarCliente(index) {
    clientes.splice(index, 1);

    mostrarClientes();
    actualizarSelectClientes();
    actualizarSelectClientesReserva();

    guardarDatos();
}

function actualizarSelectClientes() {
    let select = document.getElementById("clienteAuto");
    select.innerHTML = "";

    clientes.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        select.appendChild(opt);
    });
}

function actualizarSelectClientesReserva() {
    let select = document.getElementById("clienteReserva");
    select.innerHTML = "";

    clientes.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        select.appendChild(opt);
    });
}

// =====================
// AUTOS (CRUD)
// =====================

function agregarAuto() {
    let modelo = document.getElementById("modeloAuto").value;
    let placa = document.getElementById("placaAuto").value;
    let cliente = document.getElementById("clienteAuto").value;

    if (!modelo || !placa || !cliente) return;

    autos.push({ modelo, placa, cliente });

    document.getElementById("modeloAuto").value = "";
    document.getElementById("placaAuto").value = "";

    mostrarAutos();
    actualizarSelectAutos();

    guardarDatos();
}

function mostrarAutos() {
    let lista = document.getElementById("listaAutos");
    lista.innerHTML = "";

    autos.forEach((a, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${a.modelo} - ${a.placa} (${a.cliente})
            <button onclick="editarAuto(${index})">✏️</button>
            <button onclick="eliminarAuto(${index})">🗑️</button>
        `;

        lista.appendChild(li);
    });
}

function editarAuto(index) {
    let modelo = prompt("Modelo:", autos[index].modelo);
    let placa = prompt("Placa:", autos[index].placa);

    if (!modelo || !placa) return;

    autos[index].modelo = modelo;
    autos[index].placa = placa;

    mostrarAutos();
    actualizarSelectAutos();

    guardarDatos();
}

function eliminarAuto(index) {
    autos.splice(index, 1);

    mostrarAutos();
    actualizarSelectAutos();

    guardarDatos();
}

function actualizarSelectAutos() {
    let select = document.getElementById("autoReserva");
    select.innerHTML = "";

    autos.forEach(a => {
        let opt = document.createElement("option");
        opt.value = `${a.modelo} - ${a.placa}`;
        opt.textContent = `${a.modelo} (${a.placa})`;
        select.appendChild(opt);
    });
}

// =====================
// EMPLEADOS (CRUD)
// =====================

function agregarEmpleado() {
    let nombre = document.getElementById("nombreEmpleado").value;
    let cargo = document.getElementById("cargoEmpleado").value;

    if (!nombre || !cargo) return;

    empleados.push({ nombre, cargo });

    document.getElementById("nombreEmpleado").value = "";
    document.getElementById("cargoEmpleado").value = "";

    mostrarEmpleados();
    actualizarSelectEmpleados();

    guardarDatos();
}

function mostrarEmpleados() {
    let lista = document.getElementById("listaEmpleados");
    lista.innerHTML = "";

    empleados.forEach((e, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${e.nombre} - ${e.cargo}
            <button onclick="editarEmpleado(${index})">✏️</button>
            <button onclick="eliminarEmpleado(${index})">🗑️</button>
        `;

        lista.appendChild(li);
    });
}

function editarEmpleado(index) {
    let nombre = prompt("Nombre:", empleados[index].nombre);
    let cargo = prompt("Cargo:", empleados[index].cargo);

    if (!nombre || !cargo) return;

    empleados[index].nombre = nombre;
    empleados[index].cargo = cargo;

    mostrarEmpleados();
    actualizarSelectEmpleados();

    guardarDatos();
}

function eliminarEmpleado(index) {
    empleados.splice(index, 1);

    mostrarEmpleados();
    actualizarSelectEmpleados();

    guardarDatos();
}

function actualizarSelectEmpleados() {
    let select = document.getElementById("empleadoReserva");
    select.innerHTML = "";

    empleados.forEach(e => {
        let opt = document.createElement("option");
        opt.value = e.nombre;
        opt.textContent = e.nombre;
        select.appendChild(opt);
    });
}

// =====================
// RESERVAS (CRUD BÁSICO)
// =====================

function crearReserva() {
    let cliente = document.getElementById("clienteReserva").value;
    let auto = document.getElementById("autoReserva").value;
    let empleado = document.getElementById("empleadoReserva").value;
    let fecha = document.getElementById("fechaReserva").value;

    if (!cliente || !auto || !empleado || !fecha) return;

    reservas.push({ cliente, auto, empleado, fecha });

    document.getElementById("fechaReserva").value = "";

    mostrarReservas();

    guardarDatos();
}

function mostrarReservas() {
    let lista = document.getElementById("listaReservas");
    lista.innerHTML = "";

    reservas.forEach((r, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${r.fecha} - ${r.cliente} - ${r.auto} - ${r.empleado}
            <button onclick="eliminarReserva(${index})">🗑️</button>
        `;

        lista.appendChild(li);
    });
}

function eliminarReserva(index) {
    reservas.splice(index, 1);

    mostrarReservas();

    guardarDatos();
}