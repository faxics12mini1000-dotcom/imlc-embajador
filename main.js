/* IA en las escuelas – Carlo Serafín
   JS sin dependencias: formulario mailto y revisión de exámenes de ejemplo. */
(function () {
  "use strict";

  var EMAIL = "faxics12mini1000@gmail.com";
  var ASUNTO = "Interés escuela – IA";

  /* ---------- Formulario para escuelas ---------- */
  var form = document.getElementById("form-escuela");
  if (form) {
    var errorBox = document.getElementById("form-error");
    var okBox = document.getElementById("form-ok");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var requeridos = form.querySelectorAll("[required]");
      var primeroInvalido = null;
      requeridos.forEach(function (campo) {
        var valido = campo.value.trim() !== "";
        campo.setAttribute("aria-invalid", valido ? "false" : "true");
        if (!valido && !primeroInvalido) primeroInvalido = campo;
      });

      if (primeroInvalido) {
        errorBox.hidden = false;
        okBox.hidden = true;
        primeroInvalido.focus();
        return;
      }
      errorBox.hidden = true;

      var v = function (name) { return form.elements[name].value.trim(); };
      var cuerpo = [
        "Hola, Carlo:",
        "",
        "Nos interesa el proyecto de IA en las escuelas.",
        "",
        "Escuela: " + v("escuela"),
        "Ciudad: " + v("ciudad"),
        "Contacto: " + v("contacto"),
        "Nivel: " + v("nivel"),
        "",
        "Mensaje:",
        v("mensaje") || "(sin mensaje)"
      ].join("\r\n");

      var href = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(ASUNTO) +
        "&body=" + encodeURIComponent(cuerpo);

      window.location.href = href;
      okBox.hidden = false;
    });

    form.addEventListener("input", function (event) {
      var campo = event.target;
      if (campo.getAttribute("aria-invalid") === "true" && campo.value.trim() !== "") {
        campo.setAttribute("aria-invalid", "false");
      }
    });
  }

  /* ---------- Exámenes de ejemplo ---------- */
  var exam = document.querySelector("form[data-exam]");
  if (exam) {
    var preguntas = exam.querySelectorAll("fieldset.q");
    var score = exam.querySelector(".score");
    var botonReset = exam.querySelector("[data-reset]");

    var textoOpcion = function (label) {
      return label.textContent.replace(/\s+/g, " ").trim();
    };

    exam.addEventListener("submit", function (event) {
      event.preventDefault();
      var aciertos = 0;

      preguntas.forEach(function (q) {
        var respuesta = q.getAttribute("data-answer");
        var marcada = q.querySelector("input:checked");
        var correcta = q.querySelector('input[value="' + respuesta + '"]');
        var feedback = q.querySelector(".feedback");
        var titulo = feedback.querySelector("strong");
        var bien = !!marcada && marcada.value === respuesta;

        q.querySelectorAll(".option").forEach(function (o) {
          o.classList.remove("is-right", "is-wrong");
        });
        correcta.closest(".option").classList.add("is-right");
        if (marcada && !bien) marcada.closest(".option").classList.add("is-wrong");

        q.classList.toggle("is-correct", bien);
        q.classList.toggle("is-incorrect", !bien);

        var textoCorrecta = textoOpcion(correcta.closest(".option"));
        if (bien) {
          aciertos++;
          titulo.textContent = "Correcto.";
        } else if (marcada) {
          titulo.textContent = "Incorrecto. La respuesta es: " + textoCorrecta;
        } else {
          titulo.textContent = "Sin responder. La respuesta es: " + textoCorrecta;
        }
        feedback.hidden = false;
      });

      score.textContent = "Obtuviste " + aciertos + " de " + preguntas.length + ".";
      score.focus();
    });

    if (botonReset) {
      botonReset.addEventListener("click", function () {
        exam.reset();
        preguntas.forEach(function (q) {
          q.classList.remove("is-correct", "is-incorrect");
          q.querySelectorAll(".option").forEach(function (o) {
            o.classList.remove("is-right", "is-wrong");
          });
          q.querySelector(".feedback").hidden = true;
        });
        score.textContent = "";
        var primera = exam.querySelector("input[type=radio]");
        if (primera) primera.focus();
      });
    }
  }
})();
