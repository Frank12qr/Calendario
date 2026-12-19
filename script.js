
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // CALENDARIO DE ADVIENTO - 24 REGALOS
  // =====================================

  const surprises = [
    ["🌷", "Nunca lo olvides", "No necesitas tener pareja para ser una persona maravillosa. Tu valor no depende de quién esté a tu lado. Eres suficiente tal y como eres."],
    ["☀️", "Un nuevo comienzo", "Cada día es una oportunidad para sonreír, aprender algo nuevo y descubrir motivos para ser feliz."],
    ["💗", "Eres especial", "Quizás no siempre te das cuenta, pero tienes una forma de ser que merece ser apreciada y querida."],
    ["🦋", "A tu propio ritmo", "No te compares con nadie. Tu historia es diferente y no tienes que apresurarte para vivir la vida de los demás."],
    ["🍓", "Un pequeño regalo", "Hoy quiero que hagas algo bonito por ti. Compra algo que te guste, escucha tu canción favorita o simplemente descansa."],
    ["✨", "Nunca cambies", "No pierdas esa esencia tan bonita que te hace ser tú. Las personas correctas sabrán apreciar cada parte de ti."],
    ["🌼", "Está bien no estar bien", "No tienes que sonreír todos los días. También tienes derecho a sentirte triste, descansar y volver a empezar."],
    ["🫶", "No estás sola", "Hay personas que disfrutan de tu compañía, que se alegran de verte y que desean que siempre estés bien."],
    ["🌙", "Un descanso para ti", "Deja de preocuparte por todo un ratito. Respira, descansa y recuerda que no tienes que resolverlo todo hoy."],
    ["🎀", "Un cumplido", "Mereces que te hablen bonito, que te respeten y que te demuestren con hechos lo importante que eres."],
    ["🌈", "Lo que viene", "Todavía tienes muchas experiencias por vivir, lugares por conocer y momentos que te harán reír hasta que te duela la barriga."],
    ["🧸", "Quiérete mucho", "Sé paciente contigo misma. No te exijas tanto y reconoce todo lo que has logrado hasta ahora."],
    ["💐", "Nunca aceptes menos", "No tienes que conformarte con migajas de cariño. Mereces respeto, sinceridad y personas que te valoren."],
    ["⭐", "Estoy orgulloso de ti", "Quizás este año no fue perfecto, pero llegaste hasta aquí. Eso también es una victoria."],
    ["🍀", "Un deseo para ti", "Deseo que nunca te falten motivos para reír, personas sinceras y oportunidades para cumplir tus sueños."],
    ["📸", "Crea recuerdos", "Sal, disfruta, conoce lugares y diviértete. No esperes a tener pareja para vivir experiencias bonitas."],
    ["🕊️", "Deja ir lo que pesa", "No permitas que las decepciones del pasado te quiten la ilusión de disfrutar las cosas bonitas que todavía están por llegar."],
    ["🍯", "Un poquito de alegría", "Ojalá hoy recibas una noticia bonita, una sorpresa inesperada o simplemente una razón para sonreír."],
    ["🌻", "Nunca apagues tu luz", "No permitas que nadie te haga sentir menos. Tienes muchísimo que ofrecer y mereces reconocerlo."],
    ["💌", "Una pequeña confesión", "Si alguna vez dudas de ti, recuerda que eres una persona valiosa y que mereces recibir el mismo cariño que das."],
    ["🎄", "La Navidad es para todos", "No necesitas una pareja para disfrutar la Navidad. También puedes llenarla de amor con tus amigos, familia y contigo misma."],
    ["🥰", "Date crédito", "Has superado días que pensaste que serían difíciles. Nunca olvides lo fuerte que puedes llegar a ser."],
    ["🌟", "Un último recordatorio", "No estás incompleta, no vas tarde y no necesitas demostrarle nada a nadie. Eres maravillosa siendo tú."],
    ["❤️", "Mi deseo para ti", "Quiero que esta Navidad sea el comienzo de muchísimas cosas bonitas para ti. Deseo que nunca te falten motivos para sonreír, abrazos sinceros, momentos que se conviertan en recuerdos inolvidables y personas que hagan tus días más felices. Que nunca pierdas esa hermosa forma de ser, que sigas persiguiendo tus sueños y que, incluso en los días difíciles, encuentres razones para volver a sonreír. Ojalá la vida te sorprenda con oportunidades maravillosas, te permita conocer lugares increíbles y te regale todo aquello que tu corazón desea. Nunca olvides lo valiosa, especial y maravillosa que eres. Mereces cosas bonitas, hoy, mañana y siempre. ¡Feliz Navidad! 🎄❤️"]
  ];

  // =====================================
  // ELEMENTOS DEL HTML
  // =====================================

  const welcome = document.getElementById("welcome");
  const enterHouse = document.getElementById("enterHouse");

  const calendarScreen = document.getElementById("calendarScreen");
  const calendar = document.getElementById("calendar");

  const counter = document.getElementById("counter");
  const progress = document.getElementById("progress");

  const modal = document.getElementById("modal");
  const giftIcon = document.getElementById("giftIcon");
  const dayLabel = document.getElementById("dayLabel");
  const messageTitle = document.getElementById("messageTitle");
  const messageText = document.getElementById("messageText");

  const closeButton = document.getElementById("close");
  const continueButton = document.getElementById("continue");

  const snow = document.getElementById("snow");

  // =====================================
  // GUARDAR PROGRESO
  // =====================================

  // Nueva clave para iniciar las pruebas desde cero.
  const STORAGE_KEY = "regalos-amiga-v5";

  let opened = [];

  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(saved)) {
      opened = [...new Set(
        saved.filter(day =>
          Number.isInteger(day) &&
          day >= 1 &&
          day <= 24
        )
      )];
    }
  } catch (error) {
    console.warn("No se pudo recuperar el progreso:", error);
    opened = [];
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(opened)
      );
    } catch (error) {
      console.warn("No se pudo guardar el progreso:", error);
    }
  }

  // =====================================
  // FECHA Y DESBLOQUEO
  // =====================================

  function getCurrentDay() {
    const now = new Date();

    if (now.getMonth() === 11) {
      return Math.min(now.getDate(), 24);
    }

    if (now.getMonth() < 11) {
      return 0;
    }

    return 24;
  }

  // =====================================
  // CREAR LOS 24 REGALOS
  // =====================================

  function createCalendar() {
    if (!calendar) {
      console.error("No se encontró #calendar en el HTML.");
      return;
    }

    calendar.innerHTML = "";

    const currentDay = getCurrentDay();

    const colors = [
      "red",
      "pink",
      "green",
      "white"
    ];

    surprises.forEach((surprise, index) => {
      const day = index + 1;

      const unlocked = day <= currentDay;
      const discovered = opened.includes(day);

      const gift = document.createElement("button");

      gift.type = "button";
      gift.className = `day gift-${colors[index % 4]}`;

      if (day === 24) {
        gift.classList.add("special-day");
      }

      gift.dataset.day = day;

      // Bloquear los regalos de fechas futuras.
      gift.disabled = !unlocked;

      let status = "";

      if (!unlocked) {
        status = "Próximamente";
      } else if (discovered) {
        status = "Descubierto ♡";
      } else if (day === 24) {
        status = "EL GRAN DÍA";
      } else {
        status = "Abrir regalo";
      }

      gift.innerHTML = `
        <span class="day-number">${day}</span>

        <span class="present">${surprise[0]}</span>

        <span class="day-small">${status}</span>

        ${
          !unlocked
            ? '<span class="locked-message">Espera su día ✨</span>'
            : ""
        }
      `;

      // Los regalos descubiertos también se pueden abrir.
      gift.addEventListener("click", () => {
        if (unlocked) {
          openGift(index);
        }
      });

      calendar.appendChild(gift);
    });

    updateProgress();
  }

  // =====================================
  // ABRIR UN REGALO
  // =====================================

  function openGift(index) {
    const surprise = surprises[index];

    if (!surprise) return;

    const day = index + 1;

    // Solo contar el regalo la primera vez.
    if (!opened.includes(day)) {
      opened.push(day);
      saveProgress();
    }

    // Actualizar el estado visual.
    const gift = calendar.querySelector(
      `[data-day="${day}"]`
    );

    if (gift) {
      const status = gift.querySelector(".day-small");

      if (status) {
        status.textContent = "Descubierto ♡";
      }
    }

    updateProgress();

    // Mostrar el mensaje en la ventana rosada.
    giftIcon.textContent = surprise[0];
    dayLabel.textContent = `Día ${day}`;
    messageTitle.textContent = surprise[1];
    messageText.textContent = surprise[2];

    // Mostrar el modal.
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
  }

  // =====================================
  // CONTADOR Y BARRA DE PROGRESO
  // =====================================

  function updateProgress() {
    const total = surprises.length;
    const discovered = opened.length;

    const percentage = (discovered / total) * 100;

    if (counter) {
      counter.textContent = `${discovered} / ${total}`;
    }

    if (progress) {
      progress.style.width = `${percentage}%`;
    }
  }

  // =====================================
  // CERRAR MODAL
  // =====================================

  function closeGift() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
  }

  closeButton.addEventListener("click", closeGift);

  continueButton.addEventListener("click", closeGift);

  // Cerrar al tocar fuera de la carta.
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeGift();
    }
  });

  // Cerrar con Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeGift();
    }
  });

  // =====================================
  // ENTRAR A LA CASITA
  // =====================================

  function enterCalendar() {
    welcome.classList.add("leaving");

    calendarScreen.classList.remove("hidden");

    setTimeout(() => {
      welcome.classList.add("hidden");
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }, 850);
  }

  enterHouse.addEventListener("click", enterCalendar);

  // =====================================
  // NIEVE ANIMADA
  // =====================================

  function createSnow() {
    if (!snow) return;

    snow.innerHTML = "";

    for (let i = 0; i < 65; i++) {
      const flake = document.createElement("span");

      flake.className = "snowflake";
      flake.textContent = "❄";

      flake.style.left = `${Math.random() * 100}%`;

      flake.style.animationDuration =
        `${5 + Math.random() * 10}s`;

      flake.style.animationDelay =
        `${Math.random() * 10}s`;

      flake.style.fontSize =
        `${8 + Math.random() * 12}px`;

      flake.style.opacity =
        `${0.3 + Math.random() * 0.7}`;

      snow.appendChild(flake);
    }
  }

  // =====================================
  // INICIAR CALENDARIO
  // =====================================

  createCalendar();
  createSnow();

});
