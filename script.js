
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");

const calculateButton = document.getElementById("calculate");
const resetButton = document.getElementById("reset");
const clearHistoryButton = document.getElementById("clear-history");

const result = document.getElementById("result");
const historyList = document.getElementById("history-list");

// Load saved history
let history = JSON.parse(
  localStorage.getItem("bmiHistory") || "[]"
);

function getCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy weight";
  if (bmi < 30) return "Overweight";
  return "Obesity";
}

function renderHistory() {
  historyList.innerHTML = "";

  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.date} — BMI: ${item.bmi} (${item.category})`;
    historyList.appendChild(li);
  });
}

function calculateBMI() {
  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);

  if (
    heightInput.value.trim() === "" ||
    weightInput.value.trim() === "" ||
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    result.textContent = "Please enter valid height and weight.";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  const roundedBMI = bmi.toFixed(1);
  const category = getCategory(bmi);

  result.innerHTML = `
    <p>Your BMI</p>
    <h2>${roundedBMI}</h2>
    <p>${category}</p>
    <p>General adult reference range: 18.5–24.9</p>
  `;

  history.unshift({
    date: new Date().toLocaleDateString(),
    bmi: roundedBMI,
    category: category
  });

  history = history.slice(0, 10);

  localStorage.setItem("bmiHistory", JSON.stringify(history));

  renderHistory();
}

function resetCalculator() {
  heightInput.value = "";
  weightInput.value = "";
  result.innerHTML = "<p>Your BMI will appear here</p>";
}

function clearHistory() {
  history = [];
  localStorage.removeItem("bmiHistory");
  renderHistory();
}

calculateButton.addEventListener("click", calculateBMI);
resetButton.addEventListener("click", resetCalculator);
clearHistoryButton.addEventListener("click", clearHistory);

renderHistory();
