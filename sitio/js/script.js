const arrayHobbies = [];

function agregar() {
    const input = document.getElementById("hobby");
    const div = document.getElementById("hobby-msg");
    const hobby = input.value.trim();
    if (hobby != "") {
        arrayHobbies.push(hobby);
        actualizarLista();
        input.value = "";
        div.innerText = "";
    } else {
        div.innerText = "Ingrese una afición antes de agregar";
    }
}

function eliminar(indice) {
    arrayHobbies.splice(indice, 1);
    actualizarLista();
}

function actualizarLista() {
    const ul = document.getElementById("hobby-list");
    ul.innerHTML = "";
    for (let i = 0; i < arrayHobbies.length; i++) {
        const li = document.createElement("li");
        li.className = "list-group-item";
        const span = document.createElement("span");
        span.innerText = arrayHobbies[i];
        const btn = document.createElement("button");
        btn.innerText = "Eliminar";
        btn.className = "btn btn-sm btn-outline-danger";
        btn.setAttribute("type", "button");
        btn.onclick = function() { eliminar(i); };
        li.appendChild(span);
        li.appendChild(btn);
        ul.appendChild(li);
    }
}

function limpiar() {
    arrayHobbies.length = 0;
    actualizarLista();
    const ids = ["username-msg","password-msg","re-password-msg","direccion-msg","comuna-msg","telefono-msg","url-msg","hobby-msg","hobbies-msg"];
    for (let i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).innerText = "";
    }
}

// --- Funciones auxiliares de validación (sin REGEX) ---

function esSoloLetrasYNumeros(str) {
    for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        const esLetra = (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
        const esDigito = c >= 48 && c <= 57;
        if (!esLetra && !esDigito) return false;
    }
    return true;
}

function esLetra(c) {
    const code = c.charCodeAt(0);
    return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

function esDigito(c) {
    const code = c.charCodeAt(0);
    return code >= 48 && code <= 57;
}

// --- Validaciones individuales ---

function validarUsername() {
    const input = document.getElementById("username");
    const div = document.getElementById("username-msg");
    const username = input.value;

    if (username == "") {
        div.innerText = "Debe ingresar un nombre de usuario";
        return false;
    }
    if (username.length < 5 || username.length > 10) {
        div.innerText = "El nombre debe tener entre 5 y 10 caracteres";
        return false;
    }
    if (!esLetra(username[0])) {
        div.innerText = "El nombre debe comenzar con una letra";
        return false;
    }
    // Solo letras al inicio, dígitos solo al final
    let encontroDigito = false;
    for (let i = 0; i < username.length; i++) {
        if (esDigito(username[i])) {
            encontroDigito = true;
        } else if (encontroDigito) {
            div.innerText = "Los dígitos solo pueden aparecer al final del nombre";
            return false;
        }
    }
    if (!esSoloLetrasYNumeros(username)) {
        div.innerText = "El nombre no puede tener caracteres especiales";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarPassword() {
    const input = document.getElementById("password");
    const div = document.getElementById("password-msg");
    const username = document.getElementById("username").value;
    const password = input.value;

    if (password == "") {
        div.innerText = "Debe ingresar una contraseña";
        return false;
    }
    if (password.length < 3 || password.length > 6) {
        div.innerText = "La contraseña debe tener entre 3 y 6 caracteres";
        return false;
    }
    let tieneLetra = false;
    let tieneDigito = false;
    for (let i = 0; i < password.length; i++) {
        if (esLetra(password[i])) tieneLetra = true;
        if (esDigito(password[i])) tieneDigito = true;
    }
    if (!tieneLetra || !tieneDigito) {
        div.innerText = "La contraseña debe tener al menos una letra y un dígito";
        return false;
    }
    if (username != "" && password.toLowerCase().indexOf(username.toLowerCase()) != -1) {
        div.innerText = "La contraseña no puede contener el nombre de usuario";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarRePassword() {
    const div = document.getElementById("re-password-msg");
    const password = document.getElementById("password").value;
    const rePassword = document.getElementById("re-password").value;

    if (rePassword != password) {
        div.innerText = "Las contraseñas no coinciden";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarDireccion() {
    const input = document.getElementById("direccion");
    const div = document.getElementById("direccion-msg");
    if (input.value.trim() == "") {
        div.innerText = "Debe ingresar una dirección";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarComuna() {
    const select = document.getElementById("comuna");
    const div = document.getElementById("comuna-msg");
    if (select.value == "") {
        div.innerText = "Debe seleccionar una comuna";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarTelefono() {
    const input = document.getElementById("telefono");
    const div = document.getElementById("telefono-msg");
    const telefono = input.value.trim();

    if (telefono == "") {
        div.innerText = "Debe ingresar un número de teléfono";
        return false;
    }
    // Formato esperado: +56XXXXXXXXX (12 caracteres, empieza con +56, luego 9 dígitos)
    if (telefono[0] != "+") {
        div.innerText = "El teléfono debe comenzar con + (ej: +56912345678)";
        return false;
    }
    const soloNumeros = telefono.slice(1);
    if (soloNumeros.length < 8 || soloNumeros.length > 15) {
        div.innerText = "Número de teléfono inválido";
        return false;
    }
    for (let i = 0; i < soloNumeros.length; i++) {
        if (!esDigito(soloNumeros[i])) {
            div.innerText = "El teléfono solo puede contener dígitos después del +";
            return false;
        }
    }
    div.innerText = "";
    return true;
}

function validarUrl() {
    const input = document.getElementById("url");
    const div = document.getElementById("url-msg");
    const url = input.value.trim();

    if (url == "") {
        div.innerText = "";
        return true; // URL es opcional
    }
    // Verificar que empiece con http:// o https://
    const tieneHttp = url.indexOf("http://") == 0;
    const tieneHttps = url.indexOf("https://") == 0;
    if (!tieneHttp && !tieneHttps) {
        div.innerText = "La URL debe comenzar con http:// o https://";
        return false;
    }
    // Verificar que haya algo después del protocolo
    const inicio = tieneHttps ? 8 : 7;
    if (url.length <= inicio) {
        div.innerText = "La URL no es válida";
        return false;
    }
    // Verificar que haya un punto en el dominio
    const resto = url.slice(inicio);
    if (resto.indexOf(".") == -1) {
        div.innerText = "La URL debe contener un dominio válido (ej: https://mipagina.com)";
        return false;
    }
    div.innerText = "";
    return true;
}

function validarHobbies() {
    const div = document.getElementById("hobbies-msg");
    if (arrayHobbies.length < 2) {
        div.innerText = "Debe ingresar al menos 2 aficiones";
        return false;
    }
    div.innerText = "";
    return true;
}

// --- Función principal de validación ---

function validar() {
    const u = validarUsername();
    const p = validarPassword();
    const rp = validarRePassword();
    const d = validarDireccion();
    const c = validarComuna();
    const t = validarTelefono();
    const url = validarUrl();
    const h = validarHobbies();
    if (u && p && rp && d && c && t && url && h) {
        document.querySelector("form").reset();
        limpiar();
        document.getElementById("exito-msg").style.display = "block";
        window.scrollTo(0, 0);
    }
    return false;
}

function reiniciar() {
    document.getElementById("exito-msg").style.display = "none";
}