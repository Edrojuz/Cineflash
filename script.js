// script.js
$(document).ready(function () {

    // Abrir modal y cargar la película seleccionada
    $('.reservar-btn').on('click', function () {
        const pelicula = $(this).data('pelicula'); // lee data-pelicula
        console.log('Reservar clic: ', pelicula);
        $('#peliculaSeleccionada').val(pelicula);
        // mostrar modal Bootstrap
        $('#reservaModal').modal('show');
    });

    // Manejo del submit del formulario de reserva
    $('#formReserva').on('submit', function (e) {
        e.preventDefault();

        const pelicula = $('#peliculaSeleccionada').val().trim();
        const horario = $('#horario').val();
        const asiento = $('#asiento').val();
        const metodoPago = $('#pago').val();

        console.log('Submit reserva ->', { pelicula, horario, asiento, metodoPago });

        // Validaciones básicas
        if (!pelicula) {
            alert('No se ha seleccionado la película.');
            return;
        }
        if (!horario) {
            alert('Selecciona un horario.');
            return;
        }
        if (!asiento) {
            alert('Selecciona un asiento.');
            return;
        }
        if (!metodoPago) {
            alert('Selecciona un método de pago.');
            return;
        }

        // Mostrar confirmación (simulada)
        const detalle = `
            <strong>Película:</strong> ${pelicula}<br>
            <strong>Horario:</strong> ${horario}<br>
            <strong>Asiento:</strong> ${asiento}<br>
            <strong>Método de pago:</strong> ${metodoPago}<br>
            <em>Pago simulado — no se realiza ninguna transacción.</em>
        `;
        $('#detalleReserva').html(detalle);
        $('#confirmacion').removeClass('d-none');

        // Cerrar modal
        $('#reservaModal').find(':focus').blur();   
        $('#reservaModal').modal('hide');


        // Reset del formulario
        $('#formReserva')[0].reset();
    });

    $('#confirmacion').on('click', function () {
        $(this).addClass('d-none');
    });

});
