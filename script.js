let contadorExp = 0;

function agregarExperiencia() {
    contadorExp++;
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Empresa">
        <input type="text" placeholder="Cargo">
        <textarea placeholder="Descripción"></textarea>
        <hr>
    `;
    document.getElementById("experiencias").appendChild(div);
}

function generarPDF() {

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const direccion = document.getElementById("direccion").value;
    const pais = document.getElementById("pais").value;
    const telefono = document.getElementById("telefono").value;
    const email = document.getElementById("email").value;
    const perfil = document.getElementById("perfil").value;
    const formacion = document.getElementById("formacion").value;
    const habilidadesTecnicas = document.getElementById("habilidadesTecnicas").value;
    const habilidadesBlandas = document.getElementById("habilidadesBlandas").value;
    const idiomas = document.getElementById("idiomas").value;
    const fuente = document.getElementById("fuente").value;
    const tamanoLetra = document.getElementById("tamanoLetra").value;
    const fotoInput = document.getElementById("foto");

    let fotoURL = "";
    if (fotoInput.files[0]) {
        fotoURL = URL.createObjectURL(fotoInput.files[0]);
    }

    const elemento = document.createElement("div");
    elemento.classList.add("cv-preview");
    elemento.style.fontFamily = fuente;
    elemento.style.fontSize = tamanoLetra + "px";

    elemento.innerHTML = `
        <img src="${fotoURL}" class="cv-foto">
        <h2>${nombre} ${apellido}</h2>
        <p><strong>Dirección:</strong> ${direccion}</p>
        <p><strong>Teléfono:</strong> ${pais} ${telefono}</p>
        <p><strong>Email:</strong> ${email}</p>

        <h3>Perfil Profesional</h3>
        <p>${perfil}</p>

        <h3>Experiencia Laboral</h3>
        ${document.getElementById("experiencias").innerHTML}

        <h3>Formación Académica</h3>
        <p>${formacion}</p>

        <h3>Habilidades Técnicas</h3>
        <p>${habilidadesTecnicas}</p>

        <h3>Habilidades Blandas</h3>
        <p>${habilidadesBlandas}</p>

        <h3>Idiomas</h3>
        <p>${idiomas}</p>
    `;

    html2pdf().from(elemento).save("Curriculum.pdf");
}