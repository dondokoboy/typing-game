// 1. 単語のリスト（配列）
const words = [
  "apple",
  "banana",
  "orange",
  "grape",
  "lemon",
  "melon",
  "peach",
  "cherry",
  "kiwi",
  "mango",
];

// 2. HTML要素を取得
const wordDisplay = document.getElementById("wordDisplay");
const inputField = document.getElementById("inputField");
const scoreDisplay = document.getElementById("scoreDisplay");
const resetBtn = document.getElementById("resetBtn");

// 3. 変数の初期化
let currentWord = ""; // 現在表示されている単語
let score = 0; // スコア

// 4. ランダムに単語を表示する関数
function showRandomWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  currentWord = words[randomIndex];

  const enteredElement = document.querySelector(".typed-text"); // 変更
  const remainedElement = document.querySelector(".untyped-text"); // 変更

  if (enteredElement && remainedElement) {
    enteredElement.textContent = "";
    remainedElement.textContent = currentWord;
    // クラスをリセット
    enteredElement.className = "typed-text entered";
  }
}

// 5. 単語の表示を更新する関数
function updateWordDisplay(word, typedText) {
  const enteredElement = document.querySelector(".typed-text"); // 変更
  const remainedElement = document.querySelector(".untyped-text"); // 変更

  if (!enteredElement || !remainedElement) {
    return;
  }

  const enteredPart = word.slice(0, typedText.length);
  const remainedPart = word.slice(typedText.length);

  enteredElement.textContent = enteredPart;

  // 正解の単語が入力文字で始まっているかチェック
  if (word.startsWith(typedText)) {
    enteredElement.className = "typed-text entered"; // 正解：青色
  } else {
    enteredElement.className = "typed-text wrong"; // 不正解：赤色
  }

  remainedElement.textContent = remainedPart;
}

// 5. 入力をチェックする関数
function checkInput() {
  const typedWord = inputField.value;

  // リアルタイムで表示を更新
  updateWordDisplay(currentWord, typedWord);

  if (typedWord === currentWord) {
    // 正解
    score++;
    scoreDisplay.textContent = score;
    inputField.value = "";
    showRandomWord();
  }
}

// 6. リセット関数
function resetGame() {
  score = 0;
  scoreDisplay.textContent = score;
  inputField.value = "";
  showRandomWord();
}

// 7. イベントリスナー
inputField.addEventListener("input", checkInput); // 入力のたびにチェック
resetBtn.addEventListener("click", resetGame); // リセットボタン

// 8. ゲーム開始時に最初の単語を表示
showRandomWord();
