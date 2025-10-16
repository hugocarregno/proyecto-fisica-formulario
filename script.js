const form = document.getElementById("quizForm");
const feedback = document.getElementById("feedback");
const ctx = document.getElementById("resultsChart").getContext("2d");

// "Base de datos" local (simulada)
let respuestas = JSON.parse(localStorage.getItem("respuestasFisica")) || [];

// Respuestas correctas
const correctas = {
  fuerza: "Newton",
  energia: "Movimiento",
  ley: "Inercia"
};

// Guardar nuevas respuestas y mostrar resultados
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    fuerza: form.fuerza.value,
    energia: form.energia.value,
    ley: form.ley.value,
  };

  respuestas.push(data);
  localStorage.setItem("respuestasFisica", JSON.stringify(respuestas));

  mostrarCorreccion(data);
  actualizarGrafico();
  form.reset();
});

// Mostrar corrección al usuario
function mostrarCorreccion(respuestasUsuario) {
  feedback.innerHTML = ""; // limpia anterior
  let correctasTotales = 0;

  for (let pregunta in correctas) {
    const esCorrecta = respuestasUsuario[pregunta] === correctas[pregunta];
    const mensaje = document.createElement("p");
    mensaje.innerHTML = `✔️ Pregunta sobre <strong>${pregunta}</strong>: tu respuesta fue <em>${respuestasUsuario[pregunta]}</em> → ${
      esCorrecta
        ? "<span class='correct'>Correcta ✅</span>"
        : `<span class='incorrect'>Incorrecta ❌</span> (la correcta es ${correctas[pregunta]})`
    }`;
    feedback.appendChild(mensaje);
    if (esCorrecta) correctasTotales++;
  }

  const resumen = document.createElement("p");
  resumen.innerHTML = `<strong>Resultado total:</strong> ${correctasTotales}/3 correctas`;
  feedback.appendChild(resumen);
}

// Contar cuántas respuestas correctas se han dado
function contarRespuestas(pregunta, opcion) {
  return respuestas.filter(r => r[pregunta] === opcion).length;
}

// Actualizar gráfico
let chart;
function actualizarGrafico() {
  const datos = {
    labels: ["Fuerza: Newton", "Energía: Movimiento", "Ley: Inercia"],
    datasets: [{
      label: "Cantidad de respuestas correctas",
      data: [
        contarRespuestas("fuerza", "Newton"),
        contarRespuestas("energia", "Movimiento"),
        contarRespuestas("ley", "Inercia")
      ],
      backgroundColor: ["#4CAF50", "#2196F3", "#FFC107"]
    }]
  };

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: datos,
    options: {
      scales: { y: { beginAtZero: true } },
    }
  });
}

// Cargar gráfico inicial
actualizarGrafico();
