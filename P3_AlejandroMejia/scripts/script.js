//Cunado toda la pagina se haya cargado compvaramente ejecuta la funcion pincipal
window.onload = principal;

// Función principal que se ejecuta una vez que la página HTML ha cargado por completo.
function principal() {
    actualizarRelojes();
    // Establece un intervalo para que la función actualizarRelojes se ejecute cada 1000 milisegundos (1 segundo).
    // Esto crea el efecto de un reloj que se actualiza constantemente.
    setInterval(actualizarRelojes, 1000);
}

// Recibe un objeto de tipo Date y devuelve una cadena con la hora formateada como HH:MM:SS.
function formateaHora(fecha) {
    // Obtiene las horas, minutos y segundos del objeto Date.
    var horas = fecha.getHours();
    var minutos = fecha.getMinutes();
    var segundos = fecha.getSeconds();

    // Añado un cero a la izquierda si el número es menor que 10 para mantener el formato.
    horas = horas < 10 ? '0' + horas : horas; // Si horas es por ejemplo 7, se convierte en "07". Si es 12, se queda como 12.
    minutos = minutos < 10 ? '0' + minutos : minutos; // Si minutos es 5, se convierte en "05".
    segundos = segundos < 10 ? '0' + segundos : segundos; // Si segundos es 9, se convierte en "09".

    // Devuelve la cadena de texto con el formato deseado.
    // Concateno los valores de horas, minutos y segundos con dos puntos en medio.
    return horas + ':' + minutos + ':' + segundos;
}

// Calcula y devuelve el tiempo restante desde el momento actual hasta una fecha específica.
function tiempoVacaciones(fechaVacaciones) {
    // Creo un nuevo objeto Date que contiene la fecha y hora exactas del momento en que se llama a la función.
    var ahora = new Date();
    // Calculo la diferencia total en milisegundos.
    // Restar dos objetos Date en JavaScript da como resultado el tiempo transcurrido entre ellos en milisegundos.
    var diferencia = fechaVacaciones - ahora;

    // Convierto los milisegundos a días, horas, minutos y segundos.
    // 1000ms * 60s * 60min * 24h = milisegundos en un día.
    // Math.floor() redondea hacia abajo para obtener solo los días completos.
    var dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    
    // El operador % (módulo) da el resto de una división. Aquí obtengo los milisegundos que "sobran" después de quitar los
    // días completos.
    // Luego, ese resto se divide por el número de milisegundos en una hora.
    var horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    // Se obtiene el resto de milisegundos que sobran después de quitar las horas del día actual.
    // Luego, ese resto se divide por el número de milisegundos en un minuto.
    var minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    
    // Se obtiene el resto de milisegundos que sobran después de quitar los minutos de la hora actual.
    // Luego, ese resto se divide por 1000 para obtener los segundos.
    var segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Devuelvo la cadena de texto con el formato especificado.
    // Concatena todas las partes calculadas en una sola cadena de texto.
    return dias + " días, " + horas + " horas, " + minutos + " minutos y " + segundos + " segundos";
}

// Actualiza el contenido de los divs del reloj y la cuenta atrás en el HTML.
function actualizarRelojes() {
    // Creo un nuevo objeto Date con la hora actual para esta actualización.
    var ahora = new Date();
    // Defino la fecha de fin de curso (25 de junio de 2026). Los meses en JavaScript van de 0 a 11.
    // Por eso, para junio (que es el sexto mes), se usa el número 5.
    var vacaciones = new Date(2026, 5, 25); 

    // Actualizao el contenido del div del reloj con la hora actual formateada.
    // Busco el elemento con id 'divReloj' y reemplaza su contenido HTML con el resultado de la función 'formateaHora'.
    document.getElementById('divReloj').innerHTML = formateaHora(ahora);
    
    // Actualizo el contenido del div de las vacaciones con el tiempo restante.
    // Busco el elemento con id 'divVacaciones' y reemplaza su contenido HTML con el resultado de la función 'tiempoVacaciones'.
    document.getElementById('divVacaciones').innerHTML = tiempoVacaciones(vacaciones);
}
