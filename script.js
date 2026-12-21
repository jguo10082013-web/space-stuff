const subjects = [
  {
    id: "math",
    number: "01",
    title: "Math",
    icon: "M",
    color: "#ffd166",
    role: "Plan a safe path",
    description: "Use numbers to guide a space ship.",
    intro: "Math helps astronauts know where they are and where they need to go.",
    badge: "Orbit Number Navigator",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "A rocket needs a route, not a guess.",
        idea: "Numbers help a rocket find a path.",
        body: "Math helps a rocket find its path. Teams use distance, time, speed, fuel, and angles to plan a launch and guide a space ship. A small change in the path can make a big difference.",
        callout: "Astronauts need math to know where they are, where they are going, and how much fuel they need."
      },
      {
        type: "apply",
        title: "Pick the best launch plan.",
        idea: "Distance and time can tell us speed.",
        fact: "Mission teams use distance and time to find speed.",
        body: "A space pod must fly 100 km to a station. Which plan is easiest to check?",
        choices: ["Go far and fast.", "Fly 100 km in 20 minutes.", "Go soon and see what happens."],
        answer: 1,
        feedback: "A measured distance and time let the team calculate speed and check the plan."
      },
      {
        type: "review",
        title: "Quick check: speed in space.",
        idea: "Speed tells how far something goes each minute.",
        fact: "A rocket's speed helps a team plan its path.",
        body: "A rocket flies 120 km in 3 minutes. How fast does it go each minute?",
        choices: ["40 km each minute", "123 km each minute", "360 km each minute"],
        answer: 0,
        feedback: "120 ÷ 3 = 40. Dividing distance by time gives average speed."
      }
    ],
    activity: {
      title: "Mission challenge: fuel math",
      idea: "Use division to plan a trip.",
      fact: "Rovers track power so they do not get stuck far from a charger.",
      body: "Your rover has 12 power bars. One trip to a crater uses 3 bars. How many trips can it make?",
      choices: ["3 trips", "4 trips", "9 trips"],
      answer: 1,
      feedback: "12 ÷ 3 = 4 trips. You turned a real mission into a math problem."
    }
  },
  {
    id: "science",
    number: "02",
    title: "Science",
    icon: "S",
    color: "#63e6db",
    role: "Learn how space works",
    description: "Ask questions, test ideas, and learn how space works.",
    intro: "Science helps astronauts learn what happens around them.",
    badge: "Space Scientist",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "Space is full of clues.",
        idea: "Scientists learn by testing one idea.",
        body: "Science helps crews learn how space works. They ask questions, make guesses, and test ideas about gravity, plants, light, rocks, and the human body.",
        callout: "Tests give astronauts facts they can use to make safe choices."
      },
      {
        type: "apply",
        title: "What keeps you from floating away?",
        idea: "Gravity pulls things together.",
        fact: "The Moon's gravity is about one sixth of Earth's.",
        body: "On Earth, you feel a pull to the ground. What force pulls you?",
        choices: ["Magnet force", "Gravity", "Sunlight"],
        answer: 1,
        feedback: "Gravity is the pull that brings things together. The Moon has less gravity, so astronauts can hop higher."
      },
      {
        type: "review",
        title: "Quick check: test like a scientist.",
        idea: "A fair test changes one thing.",
        fact: "A fair test changes one thing and keeps the rest the same.",
        body: "You want to know which soil helps a space plant grow best. What should you change?",
        choices: ["Change only the soil and keep the rest the same.", "Change the soil, water, light, and pot.", "Pick the soil that looks best."],
        answer: 0,
        feedback: "Changing one thing at a time makes the test fair and easier to trust."
      }
    ],
    activity: {
      title: "Mission challenge: Moon experiment",
      idea: "Write down facts you can compare.",
      fact: "Moon dirt is called regolith.",
      body: "A class wants to see how high a ball bounces on Earth and on the Moon. What should they write down?",
      choices: ["How high the ball bounces each time.", "Only their favorite ball.", "The color of the wall."],
      answer: 0,
      feedback: "Recording bounce height gives evidence you can compare. That is science in action."
    }
  },
  {
    id: "writing",
    number: "03",
    title: "Writing",
    icon: "W",
    color: "#ff8eae",
    role: "Help the crew stay in touch",
    description: "Use clear words to share what you see and what to do.",
    intro: "Clear writing helps astronauts share important facts, even when they are far from home.",
    badge: "Crew Communicator",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "The best message is easy to follow.",
        idea: "Clear words help a crew act.",
        body: "Astronauts write lists, notes, and messages every day. Clear words, useful details, and steps in the right order help another crew member understand what to do.",
        callout: "A clear message can keep a crew safe when no one is nearby to explain it."
      },
      {
        type: "apply",
        title: "Make the message mission-ready.",
        idea: "Good notes give useful details.",
        fact: "A clear place and time help a crew find a tool fast.",
        body: "Which note would help a teammate find a loose tool?",
        choices: ["The tool is loose.", "At 2:05, the silver wrench is by the left shelf.", "Look for it maybe."],
        answer: 1,
        feedback: "The strongest note tells what happened, when, what it looks like, and where to look."
      },
      {
        type: "review",
        title: "Quick check: why use a checklist?",
        idea: "A checklist keeps steps in order.",
        fact: "Checklists help crews do hard jobs in the right order.",
        body: "Why is a checklist helpful?",
        choices: ["It makes jobs take longer.", "It helps a crew remember steps in order.", "It makes every choice for an astronaut."],
        answer: 1,
        feedback: "Checklists hold the details in place so a busy crew can focus on the mission."
      }
    ],
    activity: {
      title: "Mission challenge: send a signal",
      idea: "A clear note tells a friend what to do.",
      fact: "Messages from space can take time to arrive, so clear notes matter.",
      body: "Your rover has low power. Which note tells your friend what to do?",
      choices: ["Power low!", "At 3:00, drive the rover to the charger by the red flag.", "The rover is tired."],
      answer: 1,
      feedback: "Specific details make a message useful. Your teammate knows when, what, where, and why."
    }
  },
  {
    id: "art",
    number: "04",
    title: "Art & Design",
    icon: "A",
    color: "#b3a6ff",
    role: "Show what space tools see",
    description: "Use color and shape to show what space tools see.",
    intro: "Art helps scientists spot patterns in space pictures that can be hard to see in a list of numbers.",
    badge: "Space Image Maker",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "A picture can be data.",
        idea: "Color can show hidden data.",
        body: "Space tools can see kinds of light our eyes cannot. Designers use colors, shapes, and labels to turn that hidden light into pictures. These pictures can show heat, dust, or far-away stars.",
        callout: "Good design helps scientists notice clues and share them with the team."
      },
      {
        type: "apply",
        title: "Choose the useful picture.",
        idea: "A color key explains a picture.",
        fact: "A color key can turn heat into colors we can see.",
        body: "A space tool sees hot and cold parts of a cloud. Which picture helps most?",
        choices: ["Use a key: cool colors mean cold and warm colors mean hot.", "Make every part gray.", "Use no labels or pattern."],
        answer: 0,
        feedback: "A clear color key turns color into a trustworthy visual measurement."
      },
      {
        type: "review",
        title: "Quick check: design for a teammate.",
        idea: "Labels help people read a picture.",
        fact: "Labels help scientists compare one picture with another.",
        body: "What makes a space map easy to use?",
        choices: ["Tiny words and lots of extra shapes.", "A clear title, labels, and an easy order.", "Hide the main part."],
        answer: 1,
        feedback: "Good design guides the eye so a teammate can understand the idea quickly."
      }
    ],
    activity: {
      title: "Mission challenge: invent a data key",
      idea: "A key tells what each color means.",
      fact: "False-color pictures use colors to show data, not always true colors.",
      body: "You make a map with three colors. Which color key helps a scientist?",
      choices: ["Blue = cold, yellow = warm, red = hot.", "The colors mean anything you want.", "Use colors but do not say what they mean."],
      answer: 0,
      feedback: "A legend gives every color a job, turning a picture into a tool for discovery."
    }
  },
  {
    id: "geography",
    number: "05",
    title: "Geography",
    icon: "G",
    color: "#ffb85c",
    role: "Know where you are",
    description: "Read maps to find places and plan trips.",
    intro: "Geography helps crews know where they are, which way to go, and what the ground is like.",
    badge: "Galaxy Guide",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "Every place has a position.",
        idea: "Maps show where things are.",
        body: "Maps use signs, numbers, direction, and scale to show where places are. Space crews use maps and pictures to plan rover routes and avoid rocks, steep ground, and holes.",
        callout: "Knowing where you are helps a crew choose a safe path and save power."
      },
      {
        type: "apply",
        title: "Read the coordinate clue.",
        idea: "North and south are part of a place's position.",
        fact: "Latitude tells north or south; longitude tells east or west.",
        body: "A rover is at 20° north and 40° east. What does the first number tell you?",
        choices: ["How far north or south it is.", "How far east or west it is.", "How many wheels it has."],
        answer: 0,
        feedback: "Latitude lines run east–west and tell how far north or south a place is."
      },
      {
        type: "review",
        title: "Quick check: choose a safe landing site.",
        idea: "A safe path needs more than distance.",
        fact: "A map scale shows how far apart places are.",
        body: "What should a rover team check before picking a path?",
        choices: ["Only the shortest line.", "The ground, rocks, distance, and power.", "The path with the most signs."],
        answer: 1,
        feedback: "Map makers look at the whole place, not just one distance."
      }
    ],
    activity: {
      title: "Mission challenge: map the crater",
      idea: "Map tools help a friend follow a path.",
      fact: "Space teams use maps and pictures to plan rover paths on Mars.",
      body: "You draw a rover map. What should you add so a friend can use it?",
      choices: ["A title, a north arrow, a key, and a scale.", "Only a big star.", "A maze with no labels."],
      answer: 0,
      feedback: "Those map tools help another explorer understand the place and plan a route."
    }
  },
  {
    id: "technology",
    number: "06",
    title: "Technology",
    icon: "T",
    color: "#8ee9ac",
    role: "Build helpful tools",
    description: "Use code and smart machines to solve space problems.",
    intro: "Technology turns ideas into tools that can help astronauts or explore far-away places.",
    badge: "Rover Builder",
    points: 10,
    steps: [
      {
        type: "learn",
        title: "Small instructions can do big work.",
        idea: "Computers follow steps.",
        body: "Computers follow a set of steps called an algorithm. Rovers use code and sensors to notice rocks, check power, and choose what to do, even when no one is driving them.",
        callout: "Technology lets a small team explore places too far or too risky for people."
      },
      {
        type: "apply",
        title: "Program the rover turn.",
        idea: "A rover should sense before it moves.",
        fact: "Robots need step-by-step instructions because no person is steering them.",
        body: "A rover sees a rock. Which order is safest?",
        choices: ["Move, then see the rock.", "Turn any way.", "See the rock, stop, turn, then move."],
        answer: 2,
        feedback: "The rover senses first, then follows a safe order of actions."
      },
      {
        type: "review",
        title: "Quick check: step by step.",
        idea: "An algorithm is a list of steps.",
        fact: "Algorithms help spacecraft repeat a job in the same order.",
        body: "What do we call a list of steps that solves a problem?",
        choices: ["A shiny rocket part.", "An algorithm.", "A space snack."],
        answer: 1,
        feedback: "An algorithm helps people and computers do a job in the right order."
      }
    ],
    activity: {
      title: "Mission challenge: design a helper",
      idea: "A smart tool checks before it acts.",
      fact: "A rover checks its power so it can save enough to go home.",
      body: "Your robot must pick up a rock. What should it do first?",
      choices: ["Check where it is and how much power it has.", "Throw away its map.", "Turn off its sensors and drive."],
      answer: 0,
      feedback: "Good technology starts with useful information before it takes action."
    }
  }
];

const progressKey = "orbit-school-progress-v1";
const app = document.querySelector("#app");
const homeView = document.querySelector("#home-view");
const lessonView = document.querySelector("#lesson-view");
const subjectGrid = document.querySelector("#subject-grid");
const stepNav = document.querySelector("#step-nav");
const stepContent = document.querySelector("#step-content");
const feedback = document.querySelector("#feedback");
const stepActions = document.querySelector("#step-actions");
const lessonCard = document.querySelector("#lesson-card");
const overallProgress = document.querySelector("#overall-progress");
const resetProgressButton = document.querySelector("#reset-progress");
const allMissionsReward = document.querySelector("#all-missions-reward");

let currentSubject = null;
let currentStep = 0;
let lessonAnswers = {};

function readCompleted() {
  try {
    const value = JSON.parse(localStorage.getItem(progressKey));
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function writeCompleted(completed) {
  try { localStorage.setItem(progressKey, JSON.stringify(completed)); } catch (error) { /* Private browsing can block storage. */ }
}

function isCompleted(id) { return readCompleted().includes(id); }

function completedPoints(completed = readCompleted()) {
  return subjects.reduce((total, subject) => total + (completed.includes(subject.id) ? subject.points : 0), 0);
}

function renderHome() {
  const completed = readCompleted();
  overallProgress.textContent = `${completed.length} of ${subjects.length} missions · ${completedPoints(completed)} points`;
  allMissionsReward.hidden = completed.length !== subjects.length;
  subjectGrid.innerHTML = subjects.map((subject) => {
    const done = completed.includes(subject.id);
    return `
      <button class="subject-card" type="button" data-subject="${subject.id}" style="--subject-color:${subject.color}" aria-label="Open ${subject.title} mission">
        <span class="subject-card-top"><span class="subject-icon" aria-hidden="true">${subject.icon}</span><span class="subject-number">${subject.number}</span></span>
        <h3>${subject.title}</h3>
        <p>${subject.description}</p>
        <span class="subject-card-footer"><span>${done ? '<span class="completed-badge">Complete</span>' : subject.role}</span><span class="subject-arrow" aria-hidden="true">&gt;</span></span>
      </button>`;
  }).join("");
}

function showHome() {
  currentSubject = null;
  homeView.hidden = false;
  lessonView.hidden = true;
  renderHome();
  app.focus({ preventScroll: true });
}

function goHome() {
  if (location.hash) location.hash = "home";
  else showHome();
}

function setLessonHash(id) {
  const next = `subject/${id}`;
  if (location.hash.slice(1) === next) renderLesson();
  else location.hash = next;
}

function openSubject(id) {
  const subject = subjects.find((item) => item.id === id);
  if (!subject) return showHome();
  currentSubject = subject;
  currentStep = 0;
  lessonAnswers = {};
  homeView.hidden = true;
  lessonView.hidden = false;
  renderLesson();
  app.focus({ preventScroll: true });
}

function renderLesson() {
  if (!currentSubject) return;
  const subject = currentSubject;
  const done = isCompleted(subject.id);
  const completed = readCompleted();
  overallProgress.textContent = `${completed.length} of ${subjects.length} missions · ${completedPoints(completed)} points`;
  document.documentElement.style.setProperty("--subject-color", subject.color);
  document.querySelector("#lesson-icon").textContent = subject.icon;
  document.querySelector("#lesson-kicker").textContent = `MISSION ${subject.number} · ${subject.title.toUpperCase()}`;
  document.querySelector("#lesson-title").textContent = subject.title;
  document.querySelector("#lesson-intro").textContent = subject.intro;
  document.querySelector("#mission-count").textContent = `Mission ${subject.number} of ${subjects.length}`;
  renderStepNav(done);
  renderStep(done);
}

function renderStepNav(done) {
  const labels = ["Learn", "Apply", "Review", "Mission"];
  stepNav.innerHTML = labels.map((label, index) => {
    const unlocked = done || index <= currentStep;
    const answer = lessonAnswers[index];
    const completedStep = done || answer?.correct || index < currentStep;
    return `<button class="step-nav-button ${completedStep ? "is-done" : ""}" type="button" data-step="${index}" aria-current="${currentStep === index ? "step" : "false"}" ${unlocked ? "" : "disabled"}>
      <span class="step-nav-number">${completedStep ? "Done" : `0${index + 1}`}</span><span>${label}</span>
    </button>`;
  }).join("");
}

function updateProgress() {
  const stepNumber = currentStep + 1;
  const isMissionDone = currentStep === 3 && lessonAnswers[3]?.correct;
  const percent = isMissionDone ? 100 : stepNumber * 25;
  document.querySelector("#lesson-progress-text").textContent = isMissionDone ? "Mission complete" : `Step ${stepNumber} of 4`;
  document.querySelector("#lesson-progress-percent").textContent = `${percent}%`;
  document.querySelector("#lesson-progress-bar").style.width = `${percent}%`;
}

function renderStep(done) {
  updateProgress();
  const isMissionDone = currentStep === 3 && lessonAnswers[3]?.correct;
  const item = currentStep < 3 ? currentSubject.steps[currentStep] : currentSubject.activity;
  const type = currentStep < 3 ? item.type : "mission";
  const stepName = currentStep < 3 ? item.type : "mission";
  document.querySelector("#step-badge").textContent = `0${currentStep + 1} · ${stepName.toUpperCase()}`;
  feedback.className = "feedback";
  feedback.textContent = "";

  if (isMissionDone) {
    const allDone = readCompleted().length === subjects.length;
    stepContent.innerHTML = `<div class="mission-complete"><div class="complete-star" aria-hidden="true">DONE</div><div><h2>Mission complete!</h2><p>${item.feedback}</p><div class="reward-unlock"><span class="reward-label">Badge earned</span><strong>${currentSubject.badge}</strong><span>+${currentSubject.points} points</span></div>${allDone ? '<p class="all-done-note">You unlocked the final Space Scholar reward.</p>' : ''}<button class="action-button" type="button" data-action="back-home">Choose another mission &gt;</button></div></div>`;
    stepActions.innerHTML = "";
    return;
  }

  if (type === "learn") renderLearn(item);
  else renderQuestion(item, currentStep);
  if (done && currentStep === 3) {
    feedback.textContent = "You have already completed this mission. You can revisit the challenge or choose another subject.";
  }
}

function ideaMarkup(item) {
  return item.idea ? `<div class="idea-line"><span>ONE IDEA</span>${item.idea}</div>` : "";
}

function factMarkup(item) {
  return item.fact ? `<div class="fact-line"><span>SPACE FACT</span><p>${item.fact}</p></div>` : "";
}

function renderLearn(item) {
  stepContent.innerHTML = `<div class="step-content">${ideaMarkup(item)}<h2>${item.title}</h2><p class="step-lede">${item.body}</p><div class="concept-callout"><span class="concept-callout-icon" aria-hidden="true">Why</span><p><strong>Why it matters</strong>${item.callout}</p></div></div>`;
  stepActions.innerHTML = `<button class="action-button" type="button" data-action="next">I’m ready &gt;</button>`;
}

function renderQuestion(item, stepIndex) {
  const state = lessonAnswers[stepIndex] || {};
  const promptLabel = stepIndex === 3 ? "Make the call" : stepIndex === 1 ? "Try it in the real world" : "Check your thinking";
  const choices = item.choices.map((choice, index) => {
    const selected = state.selected === index;
    const className = state.correct && selected ? "is-correct" : selected && state.selected !== item.answer ? "is-wrong" : "";
    const disabled = state.correct ? "disabled" : "";
    return `<button class="choice ${className}" type="button" data-choice="${index}" ${disabled}><span class="choice-letter">${String.fromCharCode(65 + index)}</span><span>${choice}</span></button>`;
  }).join("");
  stepContent.innerHTML = `<div class="step-content">${ideaMarkup(item)}<p class="question-label">${promptLabel}</p><h2>${item.title}</h2><p class="step-lede">${item.body}</p>${factMarkup(item)}<p class="question-text">Choose the best answer:</p><div class="choices" role="group" aria-label="Answer choices">${choices}</div></div>`;
  if (state.selected !== undefined) {
    if (state.correct) {
      feedback.className = "feedback success";
      feedback.textContent = `Nice thinking! ${item.feedback}`;
    } else {
      feedback.className = "feedback try-again";
      feedback.textContent = "Not quite. Look for the choice with the clearest mission logic and try again.";
    }
  }
  if (state.correct) {
    const actionLabel = stepIndex === 3 ? "Finish mission" : stepIndex === 2 ? "Take the mission challenge" : "Continue to review";
    stepActions.innerHTML = `<button class="action-button" type="button" data-action="next">${actionLabel} &gt;</button>`;
  } else {
    stepActions.innerHTML = `<button class="ghost-action" type="button" data-action="hint">Need a hint?</button>`;
  }
}

function playSuccessChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const audioContext = new AudioContext();
    const gain = audioContext.createGain();
    const startTime = audioContext.currentTime;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.14, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.65);
    gain.connect(audioContext.destination);
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      oscillator.connect(gain);
      oscillator.start(startTime + index * 0.08);
      oscillator.stop(startTime + 0.55 + index * 0.08);
    });
    window.setTimeout(() => audioContext.close(), 800);
  } catch (error) {
    // Audio is a nice extra; the lesson still completes if sound is unavailable.
  }
}

function selectAnswer(index) {
  const item = currentStep < 3 ? currentSubject.steps[currentStep] : currentSubject.activity;
  const correct = index === item.answer;
  lessonAnswers[currentStep] = { selected: index, correct };
  if (correct && currentStep === 3) {
    const completed = readCompleted();
    if (!completed.includes(currentSubject.id)) writeCompleted([...completed, currentSubject.id]);
    playSuccessChime();
  }
  renderLesson();
}

function nextStep() {
  if (currentStep < 3) {
    currentStep += 1;
    renderLesson();
    document.querySelector("#lesson-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function showHint() {
  const hints = [
    "Start with the one idea this step is teaching. What would help the crew make a safe, repeatable choice?",
    "Look for the answer with specific details, a clear order, or useful evidence.",
    "Ask yourself: which option would help another explorer do the job correctly?",
    "Think like a mission teammate. Choose the option that gives the clearest next step."
  ];
  feedback.className = "feedback";
  feedback.textContent = hints[currentStep];
}

subjectGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-subject]");
  if (card) setLessonHash(card.dataset.subject);
});

stepNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button || button.disabled) return;
  currentStep = Number(button.dataset.step);
  renderLesson();
});

lessonCard.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-choice]");
  if (choice) return selectAnswer(Number(choice.dataset.choice));
  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "next") return nextStep();
  if (action.dataset.action === "hint") return showHint();
  if (action.dataset.action === "back-home") return goHome();
});

document.querySelector("#back-home").addEventListener("click", goHome);
resetProgressButton.addEventListener("click", () => {
  if (readCompleted().length && window.confirm("Reset all completed missions?")) {
    writeCompleted([]);
    currentStep = 0;
    lessonAnswers = {};
    renderHome();
    if (!lessonView.hidden) renderLesson();
  }
});

function routeFromHash() {
  const route = location.hash.slice(1);
  if (route.startsWith("subject/")) openSubject(route.split("/")[1]);
  else showHome();
}

window.addEventListener("hashchange", routeFromHash);
routeFromHash();
