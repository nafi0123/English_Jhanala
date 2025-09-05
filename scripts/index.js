const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLoadLesson(json.data));
};
const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};
// id
// :
// 101
// lessonName
// :
// "Basic Vocabulary"
// level_no
// :
// 1

const loadLevelWord = (id) => {
  manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((details) => {
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      const classBtn = document.getElementsByClassName("lesson-btn");
      for (let btn of classBtn) {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline", "btn-primary");
      }
      clickBtn.classList.add("btn-primary");
      clickBtn.classList.remove("btn-outline");

      displayWordDetails(details.data);
    });
};

//   {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}

// {
// "status": true,
// "message": "successfully fetched a word details",
// "data": {
// "word": "Eager",
// "meaning": "আগ্রহী",
// "pronunciation": "ইগার",
// "level": 1,
// "sentence": "The kids were eager to open their gifts.",
// "points": 1,
// "partsOfSpeech": "adjective",
// "synonyms": [
// "enthusiastic",
// "excited",
// "keen"
// ],
// "id": 5
// }
// }
const showDisplayDetails = (word) => {
  const detailsBox = document.getElementById("word-details-container");

  detailsBox.innerHTML = `
    <div class="">
            <h2 class="text-2xl font-bold">
              ${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${
    word.pronunciation
  })
            </h2>
          </div>
          <div class="">
            <h2 class="font-bold">Meaning</h2>
            <p>${word.meaning}</p>
          </div>
          <div class="">
            <h2 class="font-bold">Example</h2>
            <p>${word.sentence}</p>
          </div>
          <div class="">
            <h2 class="font-bold">Synonym</h2>
            <div class="">${createElements(word.synonyms)}</div>
          </div>
    
    
    `;

  document.getElementById("my_modal_1").showModal();
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadWordDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((json) => showDisplayDetails(json.data));
};

const displayWordDetails = (words) => {
  
  const wordContainer = document.getElementById("word-container");


  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
    <div
        class="text-center  col-span-full rounded-xl py-10 space-y-6 font-bangla"
      >
        <img class="mx-auto" src="./assets/alert-error.png"/>
        <p class="text-xl font-medium text-gray-400">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
      </div>
    
    `;
    manageSpinner(false)
    return;
  }

  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
                <div class="shadow-md bg-white  h-[300px] flex flex-col justify-center items-center rounded-md">
                <h4 class="mb-2 text-2xl font-bold text-[#18181B]">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h4>
                <p class="mb-2">Meaning /Pronounciation</p>
                <p class=" mb-2text-[#18181B] font-bold">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${ word.pronunciation ? word.pronunciation : "Pronounciation পাওয়া  যায়নি"} "</p>

                <div class="flex justify-between w-full px-2">
                      <button onclick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
                        <i class="fa-solid fa-circle-info"></i>
                      </button>
                    <button onclick="pronounceWord('${
            word.word
          }')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
            </div>`;

    wordContainer.appendChild(card);

  });
  manageSpinner(false)
};

const displayLoadLesson = (data) => {
  const levelContainer = document.getElementById("level-container");

  for (let lesson of data) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" class="btn btn-primary lesson-btn" onclick="loadLevelWord(${lesson.level_no})"><i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>`;

    levelContainer.appendChild(btnDiv);
  }
};

document.getElementById("btn-search").addEventListener("click", () => {
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue)
      );

      displayWordDetails(filterWords);
    });
});
loadLesson();
