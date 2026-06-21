const sessions = {
  a: [
    {
      title: "1. Dynamisk oppvarming",
      time: "8 min",
      note: "Gjør kroppen klar til sprint og hopp.",
      exercises: [
        {
          name: "Løpsserie",
          dose: "4–5 min",
          setup: "20 meter hver vei: rolig jogg, høye kneløft, spark bak, sideveis løp begge veier, åpne/lukke hofter og utfall med rotasjon.",
          coach: "Hold flyt. Ikke stopp for mye mellom øvelsene."
        },
        {
          name: "Progressive løp",
          dose: "3 x 20 m",
          setup: "Første drag på 60 %, andre på 80 %, tredje på 90 %.",
          coach: "Siste drag skal være raskt, men ikke maks."
        }
      ]
    },
    {
      title: "2. Aktivering og fotarbeid",
      time: "5 min",
      note: "Kort del for rytme, balanse og raske føtter.",
      exercises: [
        {
          name: "Raske føtter over linje",
          dose: "3 x 10 sek",
          setup: "Bruk en linje på banen. Spillerne jobber raskt frem og tilbake over linjen med korte steg.",
          coach: "Raske føtter, lett på tå. Ikke gjør dette til kondisjon."
        },
        {
          name: "Fallstart",
          dose: "3 x 5 m",
          setup: "Stå høyt, len kroppen frem til de må løpe, og akselerer 5 meter.",
          coach: "Fin øvelse for å kjenne fremoverlent startposisjon."
        }
      ]
    },
    {
      title: "3. Spenst med murkant",
      time: "7 min",
      note: "Bruk murkant på ca. 25 cm. Gå ned igjen, ikke hopp ned.",
      exercises: [
        {
          name: "Opphopp på murkant",
          dose: "3 x 5 hopp",
          setup: "Stå foran murkanten. Hopp eksplosivt opp med begge bein. Reis deg helt opp. Gå rolig ned igjen.",
          coach: "Myk landing. Knær over tær. Full kraft i hvert hopp."
        },
        {
          name: "Ettbeins opphopp",
          dose: "2 x 4 per bein",
          setup: "Hopp opp på kanten med ett bein. Land kontrollert og hold balansen i ett sekund.",
          coach: "Dette er krevende. Kutt ned til 1 x 4 hvis kvaliteten blir dårlig."
        }
      ]
    },
    {
      title: "4. Hurtighet",
      time: "8 min",
      note: "Her skal dere ha full kvalitet og gode pauser.",
      exercises: [
        {
          name: "Reaksjonssprint",
          dose: "5 x 10 m",
          setup: "Spillerne ligger på magen. På signal reiser de seg og sprinter 10 meter.",
          coach: "Pause ca. 45 sekunder. Varier signal: fløyte, klapp eller rop."
        },
        {
          name: "Maks akselerasjon",
          dose: "4 x 20 m",
          setup: "Start stående. Sprint 20 meter på 100 %.",
          coach: "Pause 60–90 sekunder. Kraftige armer og aggressive første steg."
        }
      ]
    },
    {
      title: "5. Konkurranse",
      time: "2 min",
      note: "Kort og intenst.",
      exercises: [
        {
          name: "Sprintstafett",
          dose: "2–3 lag",
          setup: "Sprint 20 meter frem og tilbake. Neste spiller starter ved berøring.",
          coach: "Stopp mens det fortsatt er høy fart og god stemning."
        }
      ]
    }
  ],
  b: [
    {
      title: "1. Dynamisk oppvarming",
      time: "8 min",
      note: "Samme start som økt A.",
      exercises: [
        {
          name: "Løpsserie",
          dose: "4–5 min",
          setup: "20 meter hver vei: rolig jogg, høye kneløft, spark bak, sideveis løp begge veier, åpne/lukke hofter og utfall med rotasjon.",
          coach: "Sørg for at de faktisk blir varme før sprint og vendinger."
        },
        {
          name: "Progressive løp",
          dose: "3 x 20 m",
          setup: "Første drag på 60 %, andre på 80 %, tredje på 90 %.",
          coach: "Ingen maksimal sprint ennå."
        }
      ]
    },
    {
      title: "2. Aktivering og retningskontroll",
      time: "5 min",
      note: "Forbereder vendinger og raske retningsendringer.",
      exercises: [
        {
          name: "Sideveis shuffle",
          dose: "3 x 10 m hver vei",
          setup: "Lav posisjon. Beveg deg sideveis uten å krysse beina.",
          coach: "Kort kontakt med bakken. Bruk armene aktivt."
        },
        {
          name: "Brems og frys",
          dose: "4 x 8 m",
          setup: "Sprint 8 meter, brems raskt og frys i god fotballposisjon.",
          coach: "Viktig for vendinger. De må lære å bremse før de kan vende raskt."
        }
      ]
    },
    {
      title: "3. Spenst og sideveis kraft",
      time: "7 min",
      note: "Mer relevant for vendinger og dueller.",
      exercises: [
        {
          name: "Skøytehopp",
          dose: "3 x 6 hver side",
          setup: "Hopp sideveis fra ett bein til det andre. Land kontrollert og hold balansen i ett sekund.",
          coach: "Kvalitet før lengde. Ikke la knærne falle innover."
        },
        {
          name: "Opphopp på murkant",
          dose: "2 x 5 hopp",
          setup: "Hopp eksplosivt opp på murkanten med begge bein. Gå rolig ned igjen.",
          coach: "Hvert hopp skal være eksplosivt, ikke bare raskt gjennomført."
        }
      ]
    },
    {
      title: "4. Hurtighet med vending",
      time: "8 min",
      note: "Akselerasjon, brems og ny akselerasjon.",
      exercises: [
        {
          name: "Sprint med vending",
          dose: "5 x 10 + 10 m",
          setup: "Sprint 10 meter, berør kjegle, vend raskt og sprint tilbake.",
          coach: "Lavt tyngdepunkt i vendingen. Pause ca. 45 sekunder."
        },
        {
          name: "Maks sprint",
          dose: "4 x 20 m",
          setup: "Sprint 20 meter på 100 %.",
          coach: "Ikke start neste drag før spillerne er klare for full fart."
        }
      ]
    },
    {
      title: "5. Konkurranse",
      time: "2 min",
      note: "Velg én variant.",
      exercises: [
        {
          name: "1 mot 1 sprint",
          dose: "15–20 m",
          setup: "To spillere starter side om side. Første til målstreken vinner.",
          coach: "Match gjerne spillere på omtrent lik fart."
        },
        {
          name: "Alternativ: Sprintstafett",
          dose: "2–3 lag",
          setup: "Bruk stafett hvis gruppen er stor eller du vil ha mer lagfølelse.",
          coach: "Kort konkurranse, ikke mange runder."
        }
      ]
    }
  ]
};

let currentSession = localStorage.getItem("currentSession") || "a";
let timerSeconds = Number(localStorage.getItem("timerSeconds30")) || 30 * 60;
let timerInterval = null;

const container = document.getElementById("sessionContainer");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const nextBtn = document.getElementById("nextBtn");
const scrollTopBtn = document.getElementById("scrollTopBtn");

function formatTime(seconds) {
  const min = Math.floor(seconds / 60).toString().padStart(2, "0");
  const sec = (seconds % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}

function updateTimer() {
  timerEl.textContent = formatTime(timerSeconds);
  localStorage.setItem("timerSeconds30", timerSeconds);
}

function getCheckKey(session, blockIndex, exerciseIndex) {
  return `done30_${session}_${blockIndex}_${exerciseIndex}`;
}

function renderSession() {
  localStorage.setItem("currentSession", currentSession);
  document.querySelectorAll(".tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.session === currentSession);
  });

  container.innerHTML = "";

  sessions[currentSession].forEach((block, blockIndex) => {
    const blockEl = document.createElement("article");
    blockEl.className = "block";

    blockEl.innerHTML = `
      <div class="block-header">
        <h2>${block.title}</h2>
        <p>${block.time} · ${block.note}</p>
      </div>
    `;

    block.exercises.forEach((exercise, exerciseIndex) => {
      const key = getCheckKey(currentSession, blockIndex, exerciseIndex);
      const checked = localStorage.getItem(key) === "true";

      const exerciseEl = document.createElement("div");
      exerciseEl.className = `exercise ${checked ? "done" : ""}`;
      exerciseEl.innerHTML = `
        <div class="exercise-top">
          <input class="check" type="checkbox" ${checked ? "checked" : ""} aria-label="Marker øvelse ferdig" />
          <div>
            <h3>${exercise.name}</h3>
            <div class="meta">
              <span class="pill">${exercise.dose}</span>
            </div>
            <p>${exercise.setup}</p>
            <div class="tip"><strong>Trener:</strong> ${exercise.coach}</div>
          </div>
        </div>
      `;

      const checkbox = exerciseEl.querySelector(".check");
      checkbox.addEventListener("change", () => {
        localStorage.setItem(key, checkbox.checked);
        exerciseEl.classList.toggle("done", checkbox.checked);
      });

      blockEl.appendChild(exerciseEl);
    });

    container.appendChild(blockEl);
  });
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    currentSession = btn.dataset.session;
    renderSession();
  });
});

startBtn.addEventListener("click", () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimer();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 30 * 60;
  Object.keys(localStorage)
    .filter(key => key.startsWith("done30_"))
    .forEach(key => localStorage.removeItem(key));
  updateTimer();
  renderSession();
});

nextBtn.addEventListener("click", () => {
  const exercises = [...document.querySelectorAll(".exercise")];
  const next = exercises.find(el => !el.classList.contains("done"));
  if (next) next.scrollIntoView({ behavior: "smooth", block: "center" });
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

updateTimer();
renderSession();
