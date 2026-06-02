const titleInput = document.getElementById("titleInput");  //constは変えられない箱→変える必要がないから
const dateInput = document.getElementById("dateInput");
const memoInput = document.getElementById("memoInput");
const addButton = document.getElementById("addButton");
const recordList = document.getElementById("recordList");

let records = JSON.parse(localStorage.getItem("records")) || [];

function saveRecords() {
  localStorage.setItem("records", JSON.stringify(records));
}

function renderRecords() {
  recordList.innerHTML = "";

  records.forEach((record, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <h3>${record.title}</h3>
      <p>日付: ${record.date}</p>
      <p>${record.memo}</p>
      <button onclick="deleteRecord(${index})">削除</button>
    `;

    recordList.appendChild(li);
  });
}

function addRecord() {
  const title = titleInput.value;
  const date = dateInput.value;
  const memo = memoInput.value;

  if (title === "") {
    alert("タイトルを入力してください");
    return;
  }

  const newRecord = {
    title: title,
    date: date,
    memo: memo
  };

  records.push(newRecord);
  saveRecords();
  renderRecords();

  titleInput.value = "";
  dateInput.value = "";
  memoInput.value = "";
}

function deleteRecord(index) {
  records.splice(index, 1);
  saveRecords();
  renderRecords();
}

addButton.addEventListener("click", addRecord);

renderRecords();