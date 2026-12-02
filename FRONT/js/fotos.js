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

document.addEventListener("DOMContentLoaded", function () {
  if (usuarioEmail === null) {
    window.location.replace("/index.html");
  }
});
