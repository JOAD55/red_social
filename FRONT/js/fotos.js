var txtEmail = document.getElementById("txtEmail");
var tglFoto = document.getElementById("foto");
var txtDescripcion = document.getElementById("txtDescripcion");
const usuarioEmail = sessionStorage.getItem("usuarioEmail");
let bas64String = "";
var files;

function enviarFoto() {
  try {
    var foto = {
      correo: txtEmail.value,
      foto: bas64String,
      descripcion: txtDescripcion.value,
    };

    const opciones = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(foto),
    };

    console.log(JSON.stringify(foto));

    fetch("http://localhost:81/foto", opciones)
      .then((data) => {
        if (data.ok) {
          alert("Foto subida");
          txtEmail.value = null;
          foto.value = null;
          txtDescripcion.value = null;
          leerFotos();
        } else {
          alert("Error al subir la foto");
        }
      })
      .catch(function (error) {
        alert(error);
        console.log(error);
      });
  } catch (error) {
    alert(error);
    console.log(error);
  }
}

function imageUploaded() {
  let file = document.querySelector("input[type=file]")["files"][0];

  let reader = new FileReader();

  reader.onload = function () {
    bas64String = reader.result.replace("data:", "").replace(/^.+,/, "");
  };
  reader.readAsDataURL(file);
}

function leerFotos() {
  fetch("http://localhost:81/foto", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then(function (datos) {
      return datos.json();
    })
    .then(function (data) {
      console.log(data.datos.length);
      let fotos = "";

      for (let i = 0; i < data.datos.length; i++) {
        fotos += `
          Correo: <span>${data.datos[i].correo}</span><br>
          Descripcion: <span>${data.datos[i].descripcion}</span><br>
          Fecha y Hora: ${data.datos[i].fecha_hora}<br>
          <img class="fotoIndividual" src="data:image/png;base64,${data.datos[i].foto}" alt="Foto subida" style="max-width: 300px;" />
          <br><br>
        `;
      }

      document.getElementById("fotos").innerHTML = fotos;
    })
    .catch(function (error) {
      alert("Ocurrio un error al leer las fotos");
      console.log(error);
    });
}

function logout() {
  sessionStorage.removeItem("usuarioEmail");
  window.location.replace("/index.html");
}

document.addEventListener("DOMContentLoaded", function () {
  if (usuarioEmail === null) {
    window.location.replace("/index.html");
    return;
  }
  leerFotos();
});
