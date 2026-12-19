let userAnswers = [];
const flaggedQuestions = new Set();
let currentQuestion = 0;
let totalSeconds = 60 * 60;
let submitted = false;
let timerIntervalId = null;
const deadline = Date.now() + 60 * 60 * 1000;

// Listening audio control
let audioPlayCounts = {};
let audioCurrentKey = null;
let audioIsPlayingAttempt = false;
let audioPlayingNow = false;

function setNavigationLock(lock){
  audioPlayingNow = lock;

  document.querySelectorAll("#palette .qbtn").forEach(item => {
    item.disabled = lock || getSectionName() === "Listening";
  });
  document.getElementById("nextBtn").disabled = lock;
  document.querySelector(".finish").disabled = lock;
  document.getElementById("backBtn").disabled = !canGoBack();
}



function normalizeLanguageText(text){
  return String(text || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/？/g, "?")
    .replace(/\?+/g, "?");
}

function getLanguageNepali(text){
  const key = normalizeLanguageText(text);

  const translations = {
    "Look at the information and answer the following questions": "तल दिइएको जानकारी हेरेर प्रश्नहरूको उत्तर दिनुहोस्।",
    "Read the Passage and Answer the Following Questions": "अनुच्छेद पढेर तलका प्रश्नहरूको उत्तर दिनुहोस्।",
    "Read the passage and answer the following questions.": "अनुच्छेद पढेर तलका प्रश्नहरूको उत्तर दिनुहोस्।",
    "Look at the illustration and choose the correct word": "चित्र हेरेर सही शब्द छान्नुहोस्।",
    "Look at the illustration and choose the correct word.": "चित्र हेरेर सही शब्द छान्नुहोस्।",
    "Read the sentence and choose the word that fits in ( ) the most.": "वाक्य पढेर खाली ठाउँमा सबैभन्दा मिल्ने शब्द छान्नुहोस्।",
    "Read the sentance and choose the word that fits in( )the most.": "वाक्य पढेर खाली ठाउँमा सबैभन्दा मिल्ने शब्द छान्नुहोस्।",
    "Read the sentance and choose the kanji that fits in( )the most.": "वाक्य पढेर खाली ठाउँमा सबैभन्दा मिल्ने कान्जी छान्नुहोस्।",
    "How do you write the underlined kanji word in hiragana?": "रेखाङ्कित कान्जी शब्दलाई हिरागानामा कसरी लेखिन्छ?",
    "How do you write the underlined hiragana word in kanji?": "रेखाङ्कित हिरागाना शब्दलाई कान्जीमा कसरी लेखिन्छ?",
    "Read the dialog and choose the phrase that fits the most.": "संवाद पढेर सबैभन्दा मिल्ने वाक्यांश छान्नुहोस्।",
    "Choose the correct one.": "सही विकल्प छान्नुहोस्।",
    "Listen to the conversation and choose the correct answer. The employees of the company are going to the canteen for lunch and discussing what they are going to eat today.": "संवाद सुनेर सही उत्तर छान्नुहोस्। कम्पनीका कर्मचारीहरू दिउँसोको खाना खान क्यान्टिनमा जाँदैछन् र आज के खाने भनेर छलफल गरिरहेका छन्।",
    "Two friends are discussing the picnic that will take place next week and what the boy will bring with him?": "दुई साथीहरू अर्को हप्ता हुने पिकनिकबारे छलफल गरिरहेका छन्। केटाले आफूसँग के ल्याउनेछ?",
    "Listen to the conversation and choose the correct answer. You can hear two friends talking. Why is the girl learning Korean?": "संवाद सुनेर सही उत्तर छान्नुहोस्। तपाईंले दुई साथीहरूको कुराकानी सुन्नुहुनेछ। केटीले किन कोरियन भाषा सिकिरहेकी छिन्?",
    "Listen to the conversation between a customer and hotel front desk staff. What is the Wi-Fi password?": "ग्राहक र होटलको रिसेप्सनका कर्मचारीबीचको संवाद सुन्नुहोस्। वाइफाइको पासवर्ड के हो?",
    "Listen to the conversation between a customer who has gone to a store to buy a vacuum cleaner and the shopkeeper. Which vacuum cleaner does the customer buy?": "भ्याकुम क्लिनर किन्न पसलमा गएको ग्राहक र पसलेबीचको संवाद सुन्नुहोस्। ग्राहकले कुन भ्याकुम क्लिनर किन्छ?",
    "At a clothing store, a customer is talking with a shop assistant. Which coat does the customer buy?": "कपडा पसलमा ग्राहकले पसलका कर्मचारीसँग कुराकानी गरिरहेका छन्। ग्राहकले कुन कोट किन्छ?",
    "“At the park, people who are cleaning are listening to an announcement.” (a) Where should they put the garbage? (b) Until what time will they clean park?": "पार्कमा सरसफाइ गरिरहेका मानिसहरूले सूचना सुनिरहेका छन्।\n(a) उनीहरूले फोहोर कहाँ राख्नुपर्छ?\n(b) उनीहरूले कति बजेसम्म पार्क सफा गर्नेछन्?",
    "At the company, two people are talking. (a) Which ballpoint pen will the man buy? (b) How many sheets of paper will he bring?": "कम्पनीमा दुई जना कुराकानी गरिरहेका छन्।\n(a) पुरुषले कुन बलपेन किन्नेछ?\n(b) उसले कति पाना कागज ल्याउनेछ?",
    "At the company, employees are listening to an announcement from their leader. (a) What will they do first when it becomes 10 o’clock? (b) Where will they have lunch?": "कम्पनीमा कर्मचारीहरूले आफ्ना प्रमुखको सूचना सुनिरहेका छन्।\n(a) १० बजेपछि उनीहरूले सबैभन्दा पहिले के गर्नेछन्?\n(b) उनीहरूले दिउँसोको खाना कहाँ खानेछन्?",


  };

  return translations[key] || "";
}

function getEnglishTranslationPairs(q){
  return [...new Set([q.instruction, q.subtitle, q.question].map(normalizeLanguageText).filter(Boolean))]
    .map(english => ({english, nepali: getLanguageNepali(english)}))
    .filter(pair => pair.nepali);
}

function languageTextToHtml(text){
  return String(text || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
    .replace(/\n/g, "<br>");
}

function stripHtml(text){
  return String(text || "").replace(/<[^>]*>/g, "");
}


// Hon contains 16 vocabulary, 12 expression, 9 listening and 6 reading groups.
const SECTION_RANGES = [
  {start: 0, end: 16, name: "Script and Vocabulary"},
  {start: 16, end: 28, name: "Conversation and Expression"},
  {start: 28, end: 37, name: "Listening"},
  {start: 37, end: questions.length, name: "Reading"}
];
function getSection(index = currentQuestion){
  return SECTION_RANGES.find(range => index >= range.start && index < range.end);
}
function getSectionName(index = currentQuestion){ return getSection(index).name; }
function getSectionStart(){ return getSection().start; }
function getSectionEnd(index = currentQuestion){ return getSection(index).end; }
function getSectionQuestionNumber(){ return currentQuestion - getSectionStart() + 1; }
function updateSectionHighlight(){
  document.querySelectorAll(".sec").forEach((sec, index) => {
    sec.classList.toggle("activeSec", SECTION_RANGES[index] === getSection());
  });
}

function renderQuestionProgress(){
  const palette = document.getElementById("palette");
  palette.replaceChildren();
  for (let index = getSectionStart(); index < getSectionEnd(); index++) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "qbtn";
    item.disabled = audioPlayingNow || getSectionName() === "Listening";
    item.addEventListener("click", () => {
      if (item.disabled || navigationBlocked() || index === currentQuestion ||
          index < getSectionStart() || index >= getSectionEnd()) return;

      goToQuestion(index);
      palette.querySelector('[aria-current="step"]').focus({ preventScroll: true });
    });
    item.textContent = index - getSectionStart() + 1;
    item.classList.toggle("flagged", flaggedQuestions.has(index));
    const answer = userAnswers[index];
    const hasAnswer = questions[index].type === "double"
      ? questions[index].parts.some((part, partIndex) => answer?.[partIndex] !== undefined)
      : answer !== undefined;
    if (hasAnswer) {
      item.classList.add("answered");
    }
    if (index === currentQuestion) {
      item.classList.add("active");
      item.setAttribute("aria-current", "step");
    }
    palette.appendChild(item);
  }
}

function loadQuestion(){
  const q = questions[currentQuestion];
  document.querySelector(".content").classList.toggle("reading-content", getSectionName() === "Reading");

  document.getElementById("questionInfo").innerHTML =
    `<b>Question: ${getSectionQuestionNumber()}</b><br><b>Section: ${getSectionName()}</b>`;

  let html = "";

  if(q.instruction){
    html += `<div class="instruction">${q.instruction}</div>`;
  }

  if(q.subtitle){
    html += `<div class="subtitle">${q.subtitle}</div>`;
  }

  // Normal question: show main question here
  if(q.question && q.type !== "dialog" && q.type !== "double"){
    html += `<div class="mainQuestion">${q.question}</div>`;
  }

  // Double question: show instruction/title only here
  if(q.type === "double" && q.question){
    html += `<div class="instruction">${q.question}</div>`;
  }

  document.getElementById("questionText").innerHTML = html;

  const imgBox = document.querySelector(".image");
  const img = document.getElementById("questionImage");

  if(q.image && q.type !== "dialog"){
    img.src = q.image;
    imgBox.style.display = "block";
  }else{
    img.src = "";
    imgBox.style.display = "none";
  }

  const audioBox = document.getElementById("audioBox");
  const audioPlayer = document.getElementById("audioPlayer");
  const audioSource = document.getElementById("audioSource");

  if(q.audio){
    audioCurrentKey = String(currentQuestion);
    audioIsPlayingAttempt = false;
    playButton.textContent = "▶ Play Audio";
    setNavigationLock(false);

    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    audioSource.src = q.audio;
    audioPlayer.load();
    audioBox.style.display = "block";

    const oldMsg = document.getElementById("audioLimitMsg");
    if(oldMsg) oldMsg.remove();

    const played = audioPlayCounts[audioCurrentKey] || 0;

    if(played >= 2){
      audioPlayer.controls = false;
      playButton.hidden = true;

      const msg = document.createElement("div");
      msg.id = "audioLimitMsg";
      msg.innerHTML = "<b style='color:red;font-size:16px;'>Audio can be played only 2 times.</b>";
      audioBox.appendChild(msg);
    }else{
      audioPlayer.controls = false;
      playButton.hidden = false;

      const msg = document.createElement("div");
      msg.id = "audioLimitMsg";
      msg.innerHTML = "<span style='font-size:14px;color:#555;'>Audio plays left: " + (2 - played) + "</span>";
      audioBox.appendChild(msg);
    }

  }else{
    audioCurrentKey = null;
    audioIsPlayingAttempt = false;
    setNavigationLock(false);

    audioPlayer.pause();
    audioSource.src = "";
    audioPlayer.load();
    audioBox.style.display = "none";

    const oldMsg = document.getElementById("audioLimitMsg");
    if(oldMsg) oldMsg.remove();
  }

  const speakerBox = document.getElementById("speakerBox");
  const speakerImg = document.getElementById("speakerImg");

  if(q.speakerImage){
    speakerImg.src = q.speakerImage;
    speakerBox.style.display = "block";
  }else{
    speakerImg.src = "";
    speakerBox.style.display = "none";
  }

  if(q.type === "dialog"){
    loadDialogQuestion(q);
  }else if(q.type === "double"){
    loadDoubleQuestion(q);
  }else{
    loadSingleQuestion(q);
  }

  updateSectionHighlight();
  renderQuestionProgress();
  document.getElementById("flagBtn").setAttribute("aria-pressed", String(flaggedQuestions.has(currentQuestion)));
  document.getElementById("backBtn").disabled = !canGoBack();
}

function loadSingleQuestion(q){
  const container = document.getElementById("optionContainer");
  container.innerHTML = "";

  const hasImageOptions = q.options.some(item => typeof item === "object" && item.image);

  if(hasImageOptions){
    container.className = "imageOptions";
  }else{
    container.className = "";
  }

  q.options.forEach((item, index) => {
    const option = document.createElement("div");
    option.className = hasImageOptions ? "option imageOption" : "option";

    if(typeof item === "string"){
      option.innerText = item;
    }else{
      if(item.image){
        option.innerHTML += `<img src="${item.image}" alt="">`;
      }

      if(item.text){
        option.innerHTML += `<div style="text-align:center;">${item.text}</div>`;
      }
    }

    bindAnswerOption(option, index);

    container.appendChild(option);
  });
}

function loadDialogQuestion(q){
  const container = document.getElementById("optionContainer");
  container.innerHTML = "";
  container.className = "";

  const dialogWrap = document.createElement("div");
  dialogWrap.className = "dialogWrap";

  const dialogText = document.createElement("div");
  dialogText.className = "dialogText";
  dialogText.innerHTML = q.dialog || "";
  dialogText.style.whiteSpace = "pre-line";
  dialogText.style.lineHeight = "1.4";
  dialogWrap.appendChild(dialogText);

  if(q.sideImage){
    const sideImg = document.createElement("img");
    sideImg.className = "dialogImage";
    sideImg.src = q.sideImage;
    sideImg.alt = "";
    dialogWrap.appendChild(sideImg);
  }

  container.appendChild(dialogWrap);

  q.options.forEach((item, index) => {
    const option = document.createElement("div");
    option.className = "option";

    if(typeof item === "string"){
      option.innerText = item;
    }else{
      if(item.image){
        option.innerHTML += `<img src="${item.image}" alt="">`;
      }

      if(item.text){
        option.innerHTML += `<div style="text-align:center;">${item.text}</div>`;
      }
    }

    bindAnswerOption(option, index);

    container.appendChild(option);
  });
}

function loadDoubleQuestion(q){
  const container = document.getElementById("optionContainer");
  container.innerHTML = "";
  container.className = "";

  // Passage appears under "Your Language" and above (a)
  // Reading passage font-size is controlled here.
  if(q.passage){
    const passageBox = document.createElement("div");
    passageBox.className = "readingPassage";
    passageBox.style.fontSize = "24px";
    passageBox.style.lineHeight = "1.7";
    passageBox.style.fontWeight = "500";
    passageBox.style.marginBottom = "20px";
    passageBox.style.whiteSpace = "pre-wrap";
    passageBox.style.textAlign = "left";
    passageBox.innerHTML = q.passage;
    container.appendChild(passageBox);
  }

  q.parts.forEach((part, partIndex) => {
    const partBox = document.createElement("div");
    partBox.className = "partBox";

    const title = document.createElement("div");
    title.className = "partTitle";
    title.innerHTML = part.title || part.question || "";
    partBox.appendChild(title);

    const row = document.createElement("div");
    const hasImageOption = part.options.some(item => typeof item === "object" && item.image);

    if(hasImageOption){
      row.className = "doubleOptionRow";
    }else{
      row.className = "doubleOptionRow verticalOptions";
    }

    part.options.forEach((item, optionIndex) => {
      const option = document.createElement("div");
      option.className = "option doubleOption";

      if(typeof item === "string"){
        option.innerHTML = item;
      }else{
        if(item.image){
          option.innerHTML += `<img src="${item.image}" alt="">`;
        }

        if(item.text){
          option.innerHTML += `<div style="text-align:center;">${item.text}</div>`;
        }
      }

      bindAnswerOption(option, optionIndex, partIndex);

      row.appendChild(option);
    });

    partBox.appendChild(row);
    container.appendChild(partBox);
  });
}

function bindAnswerOption(option, optionIndex, partIndex){
  const questionIndex = currentQuestion;
  const getSelected = () => partIndex === undefined
    ? userAnswers[questionIndex]
    : userAnswers[questionIndex]?.[partIndex];

  option.classList.toggle("selected", getSelected() === optionIndex);

  option.onclick = () => {
    if (submitted || questionIndex !== currentQuestion) return;

    const wasSelected = getSelected() === optionIndex;
    if (partIndex === undefined) {
      userAnswers[questionIndex] = wasSelected ? undefined : optionIndex;
    } else {
      userAnswers[questionIndex] ??= {};
      userAnswers[questionIndex][partIndex] = wasSelected ? undefined : optionIndex;
    }

    option.parentElement.querySelector(":scope > .option.selected")?.classList.remove("selected");
    option.classList.toggle("selected", !wasSelected);
    renderQuestionProgress();
  };
}

function getResultGrade(score){
  if (score >= 200) return "A2(2)";
  if (score >= 175) return "A2(1)";
  if (score >= 145) return "A1";
  return "*";
}

function getScoreCounts(start, end){
  let correct = 0;
  let total = 0;

  for (let index = start; index < end; index++) {
    const question = questions[index];
    const parts = question.type === "double" ? question.parts : [question];
    parts.forEach((part, partIndex) => {
      const selected = question.type === "double"
        ? userAnswers[index]?.[partIndex]
        : userAnswers[index];
      total++;
      if (selected !== undefined && selected === part.answer) correct++;
    });
  }

  return { correct, total };
}

function getTotalScore(){
  const { correct, total } = getScoreCounts(0, questions.length);
  return total > 0 ? Math.round((correct / total) * 250) : 0;
}

function getSectionPercentages(){
  const sections = [];
  for (let start = 0; start < questions.length; start = getSectionEnd(start)) {
    const { correct, total } = getScoreCounts(start, getSectionEnd(start));
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    sections.push({ name: getSectionName(start), percentage });
  }
  return sections;
}

function submitTest(){
  if(submitted) return;
  closeSubmitConfirm();
  submitted = true;
  clearInterval(timerIntervalId);
  audioCurrentKey = null;
  document.getElementById("audioPlayer").pause();

  const score = getTotalScore();
  const grade = getResultGrade(score);

  document.getElementById("scoreText").innerHTML =
    `<b>Score:</b> ${score} / 250`;

  for (const id of ["correctText", "wrongText", "unansweredText"]) {
    document.getElementById(id)?.remove();
  }

  document.getElementById("percentText").innerHTML =
    `<b>Result:</b>
     <span style="font-size:30px;font-weight:bold;color:${grade === "*" ? "red" : "green"}">
       ${grade}
     </span>
     <dl class="result-section-percentages">
       ${getSectionPercentages().map(({ name, percentage }) => `
         <div><dt>${name}</dt><dd>${percentage}%</dd></div>
       `).join("")}
     </dl>`;

 for (const selector of [".top", ".green", ".main", ".footer"]) {
    document.querySelector(selector).style.setProperty("display", "none", "important");
  }
  document.getElementById("nextSectionConfirmBox")?.remove();
  closeLanguage1();

// Show Result Screen
document.getElementById("resultPage").style.display = "block";

  // Result page ko Finish/Exit/Done button click garda full Test Feedback page kholne
  setupResultFinishButton();
}

function closeResult(){
  document.getElementById("resultBox").style.display = "none";
}

function openLanguage1(){
  const pairs = getEnglishTranslationPairs(questions[currentQuestion]);
  const modal = document.getElementById("langModal1");
  modal.querySelector("table").innerHTML = pairs.length
    ? pairs.map(pair => `<tr><td><b>English</b></td><td>${languageTextToHtml(pair.english)}</td></tr><tr><td><b>Nepali</b></td><td>${languageTextToHtml(pair.nepali)}</td></tr>`).join("")
    : '<tr><td colspan="2">यस प्रश्नमा अनुवाद गर्नुपर्ने अंग्रेजी निर्देशन छैन। मूल प्रश्न यथावत् छ।</td></tr>';
  modal.style.display = "block";
}

function closeLanguage1(){
  document.getElementById("langModal1").style.display = "none";
}

// =========================================================
// SECTION CHANGE CONFIRMATION
// Section ko last question bata Next thichda confirmation dekhaucha.
// YES = next section, NO = same section ko last question ma basne.
// =========================================================
function showNextSectionConfirm(nextIndex){
  const oldBox = document.getElementById("nextSectionConfirmBox");
  if(oldBox) oldBox.remove();

  const overlay = document.createElement("div");
  overlay.id = "nextSectionConfirmBox";
  overlay.style.cssText = `
    position:fixed;
    inset:0;
    width:100%;
    height:100%;
    background:rgba(0,0,0,0.55);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:99999;
    padding:16px;
    box-sizing:border-box;
  `;

  const currentSection = getSectionName();
  const nextSection = getSectionName(nextIndex);

  overlay.innerHTML = `
    <div style="
      width:90%;
      max-width:440px;
      background:#fff;
      border-radius:12px;
      padding:28px 24px;
      text-align:center;
      box-shadow:0 8px 30px rgba(0,0,0,0.35);
      font-family:Arial, Helvetica, sans-serif;
    ">
      <div style="font-size:20px;font-weight:700;margin-bottom:12px;">
        Finish Section
      </div>
      <div style="font-size:17px;line-height:1.6;margin-bottom:8px;">
        <b>${currentSection}</b> section सक्ने हो? पुष्टि गरेपछि यो section मा फर्कन मिल्दैन।
      </div>
      <div style="font-size:18px;line-height:1.6;margin-bottom:24px;">
        के तपाईं अर्को section <b>${nextSection}</b> मा जान चाहनुहुन्छ?
      </div>
      <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;">
        <button id="nextSectionYes" type="button" style="
          min-width:120px;
          padding:11px 28px;
          background:#5b922b;
          color:#fff;
          border:none;
          border-radius:6px;
          font-size:16px;
          font-weight:700;
          cursor:pointer;
        ">Finish Section</button>
        <button id="nextSectionNo" type="button" style="
          min-width:120px;
          padding:11px 28px;
          background:#d9534f;
          color:#fff;
          border:none;
          border-radius:6px;
          font-size:16px;
          font-weight:700;
          cursor:pointer;
        ">No</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("nextSectionYes").onclick = function(){
    overlay.remove();
    goToQuestion(nextIndex);
  };

  document.getElementById("nextSectionNo").onclick = function(){
    overlay.remove();
  };
}

function canGoBack(){
  return !audioPlayingNow && getSectionName() !== "Listening" &&
    currentQuestion > getSectionStart();
}

function navigationBlocked(){
  return audioPlayingNow || submitted || document.getElementById("nextSectionConfirmBox") ||
    document.getElementById("submitConfirmBox").style.display === "block" ||
    document.getElementById("langModal1").style.display === "block";
}

function goToQuestion(index){
  currentQuestion = index;
  loadQuestion();
  document.querySelector(".content").scrollTop = 0;
}

function finishSection(){
  if (navigationBlocked()) return;

  const nextIndex = getSectionEnd();
  if (nextIndex === questions.length) {
    openSubmitConfirm();
  } else {
    showNextSectionConfirm(nextIndex);
  }
}

document.getElementById("nextBtn").onclick = () => {
  if (navigationBlocked()) return;

  if (currentQuestion + 1 === getSectionEnd()) {
    finishSection();
  } else {
    goToQuestion(currentQuestion + 1);
  }
};

document.getElementById("backBtn").onclick = () => {
  if (!navigationBlocked() && canGoBack()) {
    goToQuestion(currentQuestion - 1);
  }
};

document.querySelector(".finish").onclick = finishSection;
document.getElementById("flagBtn").onclick = () => {
  if(submitted) return;
  if(flaggedQuestions.has(currentQuestion)) flaggedQuestions.delete(currentQuestion);
  else flaggedQuestions.add(currentQuestion);
  document.getElementById("flagBtn").setAttribute("aria-pressed", String(flaggedQuestions.has(currentQuestion)));
  renderQuestionProgress();
};

function openSubmitConfirm(){
  const box = document.getElementById("submitConfirmBox");
  if(box){
    box.style.display = "block";
  }else{
    submitTest();
  }
}

function closeSubmitConfirm(){
  const box = document.getElementById("submitConfirmBox");
  if(box){
    box.style.display = "none";
  }
}
function updateTimer(){
  if(submitted) return;
  totalSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  document.getElementById("time").innerText =
    String(minutes).padStart(2,"0") + ":" + String(seconds).padStart(2,"0");
  if(totalSeconds === 0) submitTest();
}

// Audio play limit + full lock while playing
const limitedAudioPlayer = document.getElementById("audioPlayer");
const playButton = document.getElementById("playAudioBtn");
playButton.onclick = async () => {
  if(submitted || audioCurrentKey === null || audioPlayingNow || ((audioPlayCounts[audioCurrentKey] || 0) >= 2 && !audioIsPlayingAttempt)) return;
  try { 
    if(!audioIsPlayingAttempt) limitedAudioPlayer.currentTime = 0;
    await limitedAudioPlayer.play();
  } catch(e) {
    setNavigationLock(false);
    const msg = document.getElementById("audioLimitMsg");
    if(msg) msg.textContent = "Audio could not be played. Please try again.";
  }
};

limitedAudioPlayer.addEventListener("play", function(){
  if(audioCurrentKey === null) return;

  const played = audioPlayCounts[audioCurrentKey] || 0;

  if(played >= 2 && !audioIsPlayingAttempt){
    limitedAudioPlayer.pause();
    limitedAudioPlayer.currentTime = 0;
    limitedAudioPlayer.controls = false;
  playButton.hidden = true;
    setNavigationLock(false);
    alert("Audio can be played only 2 times.");
    return;
  }

  // Lock navigation and hide audio controls while audio is playing.
  // This stops students from pausing, replaying, seeking, or pressing buttons.
  setNavigationLock(true);
  limitedAudioPlayer.controls = false;
  playButton.hidden = true;

  if(!audioIsPlayingAttempt){
    audioPlayCounts[audioCurrentKey] = played + 1;
    audioIsPlayingAttempt = true;

    const msg = document.getElementById("audioLimitMsg");
    if(msg){
      const left = 2 - audioPlayCounts[audioCurrentKey];
      msg.innerHTML = "<b style='color:#333;font-size:15px;'>Audio is playing. Please wait...</b><br><span style='font-size:14px;color:#555;'>Audio plays left after this: " + left + "</span>";
    }
  }
});

limitedAudioPlayer.addEventListener("ended", function(){
  audioIsPlayingAttempt = false;
  playButton.textContent = "▶ Play Audio";
  setNavigationLock(false);

  if(audioCurrentKey === null) return;

  const played = audioPlayCounts[audioCurrentKey] || 0;
  const msg = document.getElementById("audioLimitMsg");

  if(played >= 2){
    limitedAudioPlayer.controls = false;
  playButton.hidden = true;
    if(msg){
      msg.innerHTML = "<b style='color:red;font-size:16px;'>Audio can be played only 2 times.</b>";
    }
  }else{
    limitedAudioPlayer.controls = false;
    playButton.hidden = false;
    if(msg){
      msg.innerHTML = "<span style='font-size:14px;color:#555;'>Audio plays left: " + (2 - played) + "</span>";
    }
  }
});

limitedAudioPlayer.addEventListener("error", function(){
  if(audioCurrentKey === null || submitted) return;
  audioIsPlayingAttempt = false;
  setNavigationLock(false);
  limitedAudioPlayer.controls = false;
  playButton.hidden = true;
  const msg = document.getElementById("audioLimitMsg");
  if(msg) msg.textContent = "Audio could not be loaded. You may continue.";
});

limitedAudioPlayer.addEventListener("pause", function(){
  if(submitted || audioCurrentKey === null || !audioIsPlayingAttempt || limitedAudioPlayer.ended) return;
  setNavigationLock(false);
  playButton.hidden = false;
  playButton.textContent = "Resume Audio";
});


// =========================================================
// FINAL FULL TEST FEEDBACK PAGE
// Submit Test -> Result Grade -> Finish -> All feedback
// This version shows every question item, including double parts.
// =========================================================

function setupResultFinishButton(){
  const resultPage = document.getElementById("resultPage");
  if(!resultPage) return;

  // Avoid duplicate listener
  if(!resultPage.dataset.fullFeedbackHandler){
    resultPage.addEventListener("click", function(e){
      const btn = e.target.closest("button, input[type='button'], input[type='submit'], .finish, .resultFinishBtn");
      if(!btn) return;

      const text = ((btn.innerText || btn.value || btn.textContent || "") + " " + (btn.className || "")).toLowerCase();

      if(
        text.includes("finish") ||
        text.includes("exit") ||
        text.includes("done") ||
        text.includes("終了") ||
        text.includes("完了") ||
        btn.classList.contains("finish") ||
        btn.classList.contains("resultFinishBtn")
      ){
        e.preventDefault();
        e.stopPropagation();
        if(typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        showTestFeedbackPage();
        return false;
      }
    }, true);

    resultPage.dataset.fullFeedbackHandler = "1";
  }

  // Result page ma Finish button chaina bhane automatic add garne
  const hasFinishButton = Array.from(resultPage.querySelectorAll("button, input[type='button'], input[type='submit'], .finish, .resultFinishBtn"))
    .some(btn => {
      const text = ((btn.innerText || btn.value || btn.textContent || "") + " " + (btn.className || "")).toLowerCase();
      return text.includes("finish") || text.includes("exit") || text.includes("done") || text.includes("終了") || text.includes("完了") || btn.classList.contains("finish");
    });

  if(!hasFinishButton && !document.getElementById("resultFeedbackFinishBtn")){
    const wrap = document.createElement("div");
    wrap.style.textAlign = "center";
    wrap.style.margin = "25px 0";

    const btn = document.createElement("button");
    btn.id = "resultFeedbackFinishBtn";
    btn.className = "resultFinishBtn";
    btn.type = "button";
    btn.innerText = "Finish";
    btn.onclick = function(e){
      if(e) e.preventDefault();
      showTestFeedbackPage();
      return false;
    };

    wrap.appendChild(btn);
    resultPage.appendChild(wrap);
  }
}

function ensureFeedbackStyle(){
  let style = document.getElementById("feedbackPageStyle");
  if(style) style.remove();

  style = document.createElement("style");
  style.id = "feedbackPageStyle";
  style.innerHTML = `
    html, body{
      height:auto !important;
      min-height:100% !important;
      overflow-y:auto !important;
      overflow-x:auto !important;
      margin:0;
      padding:0;
    }

    body{
      background:#f4f4f4 !important;
      font-family:Arial, Helvetica, sans-serif;
      color:#000;
    }

    #feedbackPage{
      display:block !important;
      background:#f4f4f4;
      min-height:100vh;
      height:auto !important;
      overflow:visible !important;
      position:static !important;
      width:100%;
    }

    .feedback-top{
      background:#000;
      color:#fff;
      padding:10px 16px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      position:sticky;
      top:0;
      z-index:50;
    }

    .feedback-top h2{
      margin:0;
      font-size:18px;
      font-weight:700;
    }

    .exit-test-btn,
    .resultFinishBtn{
      background:#ffdc95;
      color:#111;
      border:none;
      border-radius:4px;
      padding:9px 28px;
      font-weight:700;
      cursor:pointer;
      box-shadow:0 1px 2px rgba(0,0,0,0.25);
    }

    .feedback-green-line{
      height:18px;
      background:#5b922b;
    }

    .feedback-box{
      width:92%;
      margin:18px auto 35px;
      background:#fff;
      border:1px solid #cfcfcf;
      border-radius:12px 12px 0 0;
      overflow:visible !important;
      height:auto !important;
      max-height:none !important;
    }

    .feedback-title{
      background:#000;
      color:#fff;
      padding:13px 14px;
      font-weight:700;
      font-size:15px;
      border-radius:10px 10px 0 0;
    }

    .feedback-score-summary{
      display:flex;
      flex-wrap:wrap;
      gap:10px;
      padding:12px;
      background:#fff;
      border-bottom:1px solid #ddd;
      font-size:14px;
    }

    .feedback-score-summary span{
      display:inline-block;
      background:#f3f3f3;
      border:1px solid #ddd;
      border-radius:6px;
      padding:7px 10px;
      font-weight:700;
    }

    .feedback-note{
      padding:8px 12px 12px;
      font-size:13px;
      color:#333;
      border-bottom:1px solid #ddd;
    }

    .feedback-table-wrap{
      width:100%;
      overflow-x:auto !important;
      overflow-y:visible !important;
      height:auto !important;
      max-height:none !important;
      background:#fff;
    }

    .feedback-table{
      width:100%;
      border-collapse:collapse;
      table-layout:fixed;
      background:#fff;
      height:auto !important;
    }

    .feedback-table thead{
      display:table-header-group !important;
    }

    .feedback-table tbody{
      display:table-row-group !important;
      height:auto !important;
      max-height:none !important;
      overflow:visible !important;
    }

    .feedback-table tr{
      display:table-row !important;
    }

    .feedback-table th,
    .feedback-table td{
      border:1px solid #d8d8d8;
      padding:12px 10px;
      vertical-align:middle;
      font-size:14px;
      line-height:1.45;
      word-break:break-word;
      background:#fff;
    }

    .feedback-table th{
      background:#efefef;
      text-align:center;
      font-weight:700;
    }

    .feedback-table th span,
    .feedback-table td span{
      font-size:11px;
      color:#000;
      font-weight:600;
    }

    .feedback-no-cell{
      width:6%;
      text-align:center;
      font-weight:700;
    }

    .feedback-section-cell{
      text-align:center;
      font-weight:700;
      width:13%;
    }

    .feedback-category-cell{
      width:21%;
    }

    .feedback-result-cell{
      text-align:center;
      width:8%;
      font-size:22px !important;
      font-weight:700;
    }

    .feedback-selected-cell{
      width:26%;
    }

    .feedback-correct-cell{
      width:26%;
    }

    .correct-mark{ color:green; }
    .wrong-mark{ color:blue; }

    .feedback-answer-img{
      width:100px;
      max-height:90px;
      object-fit:contain;
      display:block;
      margin:0 auto;
    }

    .feedback-unanswered{
      font-weight:700;
    }

    @media(max-width:768px){
      .feedback-box{ width:96%; margin:10px auto 25px; }
      .feedback-table{ min-width:900px; }
      .feedback-table th, .feedback-table td{ padding:10px 8px; font-size:13px; }
      .feedback-answer-img{ width:80px; }
    }
  `;
  document.head.appendChild(style);
}

function getFeedbackSectionLabel(index){
  if(getSectionName(index) === "Script and Vocabulary"){
    return "文字<br>と<br>語彙<br><span>Script<br>and<br>Vocabulary</span>";
  }
  if(getSectionName(index) === "Conversation and Expression"){
    return "会話<br>と<br>表現<br><span>Conversation<br>and<br>Expression</span>";
  }
  if(getSectionName(index) === "Listening"){
    return "聴解<br><span>Listening<br>Comprehension</span>";
  }
  return "読解<br><span>Reading<br>Comprehension</span>";
}

function getFeedbackCategoryLabel(q, index, partIndex){
  const section = getSectionName(index);
  if(section === "Script and Vocabulary"){
    const prompt = [q.instruction, q.question].join(" ").toLowerCase();
    if(prompt.includes("underlined kanji")) return "漢字の読み<br><span>Kanji Reading</span>";
    if(prompt.includes("kanji")) return "漢字の意味と用法<br><span>Kanji Meaning and Usage</span>";
    if(prompt.includes("illustration")) return "語の意味<br><span>Word Meaning</span>";
    return "語の用法<br><span>Word Usage</span>";
  }
  if(section === "Conversation and Expression") return q.section === "Grammar" ? "文法<br><span>Grammar</span>" : "表現<br><span>Expression</span>";
  if(section === "Listening") return "内容理解<br><span>Comprehending Content</span>";
  return "内容理解<br><span>Reading Comprehension</span>";
}

function getFeedbackAnswerHtml(options, index){
  if(index === undefined || index === null || index === ""){
    return `<span class="feedback-unanswered">未解答</span><br><span>Unanswered</span>`;
  }

  if(!options || !options[index]){
    return `<span class="feedback-unanswered">未解答</span><br><span>Unanswered</span>`;
  }

  const item = options[index];

  if(typeof item === "string"){
    return item;
  }

  let html = "";

  if(item.image){
    html += `<img src="${item.image}" class="feedback-answer-img" alt="">`;
  }

  if(item.text){
    html += `<div style="text-align:center;">${item.text}</div>`;
  }

  return html || "";
}

function getFeedbackRowsData(){
  const rows = [];
  let displayNo = 1;

  questions.forEach((q, index) => {
    if(q.type === "double" && q.parts){
      q.parts.forEach((part, partIndex) => {
        const selected = userAnswers[index] ? userAnswers[index][partIndex] : undefined;
        const isCorrect = selected === part.answer;
        rows.push({
          no: displayNo,
          section: getFeedbackSectionLabel(index),
          category: getFeedbackCategoryLabel(q, index, partIndex),
          result: isCorrect,
          selected: getFeedbackAnswerHtml(part.options, selected),
          correct: getFeedbackAnswerHtml(part.options, part.answer)
        });
        displayNo++;
      });
    }else{
      const selected = userAnswers[index];
      const isCorrect = selected === q.answer;
      rows.push({
        no: displayNo,
        section: getFeedbackSectionLabel(index),
        category: getFeedbackCategoryLabel(q, index, null),
        result: isCorrect,
        selected: getFeedbackAnswerHtml(q.options, selected),
        correct: getFeedbackAnswerHtml(q.options, q.answer)
      });
      displayNo++;
    }
  });

  return rows;
}

function getFeedbackRows(){
  const rows = getFeedbackRowsData();

  const sectionCounts = {};
  rows.forEach(row => {
    sectionCounts[row.section] = (sectionCounts[row.section] || 0) + 1;
  });

  const printedSections = {};
  let html = "";

  rows.forEach(row => {
    const showSection = !printedSections[row.section];
    printedSections[row.section] = true;

    html += `
      <tr>
        <td class="feedback-no-cell">${row.no}</td>
        ${showSection ? `<td class="feedback-section-cell" rowspan="${sectionCounts[row.section]}">${row.section}</td>` : ""}
        <td class="feedback-category-cell">${row.category}</td>
        <td class="feedback-result-cell ${row.result ? "correct-mark" : "wrong-mark"}">${row.result ? "○" : "×"}</td>
        <td class="feedback-selected-cell">${row.selected}</td>
        <td class="feedback-correct-cell">${row.correct}</td>
      </tr>
    `;
  });

  return html;
}

function getFeedbackScoreSummaryHtml(){
  const score = getTotalScore();
  const grade = getResultGrade(score);

  return `
    <span>Score: ${score} / 250</span>
    <span style="color:${grade === "*" ? "red" : "green"};">Result: ${grade}</span>
    ${getSectionPercentages().map(({ name, percentage }) =>
      `<span>${name}: ${percentage}%</span>`).join("")}
  `;
}

function showTestFeedbackPage(){
  ensureFeedbackStyle();

  const totalFeedbackRows = getFeedbackRowsData().length;

  // Full body replace gareko: yesle previous page ko fixed height/overflow problem hataucha.
  document.body.innerHTML = `
    <div id="feedbackPage">
      <div class="feedback-top">
        <h2>Test Feedback</h2>
        <button type="button" class="exit-test-btn" onclick="exitTest()">Exit Test</button>
      </div>

      <div class="feedback-green-line"></div>

      <div class="feedback-box">
        <div class="feedback-title">Test Result</div>
        <div class="feedback-score-summary">
          ${getFeedbackScoreSummaryHtml()}
        </div>
        <div class="feedback-note">
          Showing all ${totalFeedbackRows} question items. Double questions are shown separately as (a) and (b).
        </div>

        <div class="feedback-table-wrap">
          <table class="feedback-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>セクション<br><span>Section</span></th>
                <th>カテゴリー<br><span>Category</span></th>
                <th>正誤<br><span>Result</span></th>
                <th>あなたが選んだ答え<br><span>Selected Answer(s)</span></th>
                <th>正答<br><span>Correct Answer(s)</span></th>
              </tr>
            </thead>
            <tbody>
              ${getFeedbackRows()}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.documentElement.style.overflowY = "auto";
  document.body.style.overflowY = "auto";
  window.scrollTo(0, 0);
}

function exitTest(){
  location.reload();
}

loadQuestion();
updateTimer();
timerIntervalId = setInterval(updateTimer, 1000);

const fullscreenButton = document.getElementById("fullscreenBtn");

if (document.fullscreenEnabled) {
  fullscreenButton.hidden = false;

  fullscreenButton.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      window.alert("Full Screen could not start. On Windows, press F11 to toggle browser full screen.");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreenButton.textContent = document.fullscreenElement ? "Exit Full Screen" : "Full Screen";
  });
}
