/* ======================================================= */
/* SWEETALERT: MENSAJE DE CONTACTO                         */
/* ======================================================= */
function mostrarAlerta() {
  Swal.fire({
    title: 'Mensaje enviado',
    text: 'Gracias por contactarnos, te responderemos pronto.',
    icon: 'success',
    confirmButtonColor: '#60bbf3ff'
  });
}

/* ======================================================= */
/* CONFIRMAR ELIMINACIÓN                                    */
/* ======================================================= */
function confirmarEliminacion() {
  Swal.fire({
    title: "¿Eliminar este tour?",
    text: "Esta acción no se puede deshacer",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#bb6363ff",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire(
        "Eliminado",
        "El tour fue eliminado correctamente.",
        "success"
      );
    }
  });
}

/* ======================================================= */
/* GUARDAR TOUR NUEVO                                      */
/* ======================================================= */
function guardarTour() {
  const destino = document.getElementById('destino').value.trim();
  const duracion = document.getElementById('duracion').value.trim();
  const precio = document.getElementById('precio').value.trim();

  if (!destino || !duracion || !precio) {
    Swal.fire("Campos incompletos", "Por favor llena todos los datos", "error");
    return;
  }

  const tbody = document.getElementById('tablaTours');
  const fila = tbody.rows.length + 1;

  // Crear nueva fila
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${fila}</td>
    <td>${destino}</td>
    <td>${duracion}</td>
    <td>${precio}</td>
    <td>
      <button class="btn btn-sm btn-warning" onclick="editarEjemplo()">Editar</button>
      <button class="btn btn-sm btn-danger" onclick="confirmarEliminacion()">Eliminar</button>
    </td>`;

  tbody.appendChild(tr);

  // Cerrar modal
  const modalEl = document.getElementById('ModalRegistrar');
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  // Limpiar formulario
  document.getElementById("formTour").reset();

  // Alerta
  Swal.fire({
    title: "Registrado",
    text: "El tour ha sido agregado a la lista",
    icon: "success",
    confirmButtonColor: 'rgba(93, 174, 224, 1)'
  });
}

/* ======================================================= */
/* EDITAR (solo demo)                                      */
/* ======================================================= */
function editarEjemplo() {
  Swal.fire({
    title: "Editar Tour",
    text: "Función en desarrollo.",
    icon: "info",
    confirmButtonColor: 'rgba(61, 235, 197, 1)'
  });
}
