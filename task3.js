class Student {
  #grades = [];
  #attendance = 0;
  constructor(id, name, grades, attendance) {
    this.id = id;
    this.name = name;
    this.grades = grades;
    this.attendance = attendance;
  }
  set grades(values) {
    if (!Array.isArray(values) || values.length === 0) {
      throw new Error("لازم تدخل الدرجات");
    }
    for (const g of values) {
      if (g === "" || g === null || g === undefined || Number.isNaN(Number(g))) {
        throw new Error("لا يمكن ترك درجة فارغة");
      }
      if (Number(g) < 0 || Number(g) > 100) {
        throw new Error("الدرجة لازم تكون بين 0 و 100");
      }
    }
    this.#grades = values.map(Number);
  }
  get grades() {
    return [...this.#grades];
  }
  set attendance(value) {
    if (value === "" || value === null || value === undefined || Number.isNaN(Number(value))) {
      throw new Error("لا يمكن ترك نسبة الحضور فارغة");
    }
    if (Number(value) < 0 || Number(value) > 100) {
      throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
    }
    this.#attendance = Number(value);
  }
  get attendance() {
    return this.#attendance;
  }
  getAverage() {
    const sum = this.grades.reduce(function (acc, grade) {
      return acc + grade;
    }, 0);
    return sum / this.grades.length;
  }
  getGrade() {
    const avg = this.getAverage();
    if (avg >= 90) return "A";
    else if (avg >= 80) return "B";
    else if (avg >= 70) return "C";
    else if (avg >= 60) return "D";
    else if (avg >= 50) return "E";
    else return "F";
  }
  getResult() {
    if (this.getAverage() >= 50 && this.attendance >= 75) return "Pass";
    else return "Need Review";
  }
}
const studentsList = [];
let nextId = 1;
const nameInput = document.getElementById("nameInput");
const grade1Input = document.getElementById("grade1Input");
const grade2Input = document.getElementById("grade2Input");
const grade3Input = document.getElementById("grade3Input");
const attendanceInput = document.getElementById("attendanceInput");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");
function escapeHtml(text) {
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}
function renderStudents() {
  studentsBox.innerHTML = `<ul class="list-group">${studentsList
    .map((s) => `<li class="list-group-item">${escapeHtml(s.name)} - المتوسط: ${s.getAverage().toFixed(2)} - التقدير: ${s.getGrade()} - النتيجة: ${s.getResult()}</li>`)
    .join("")}</ul>`;
}
addBtn.onclick = function () {
  try {
    errorBox.textContent = "";
    const name = nameInput.value.trim();
    if (name === "") {
      throw new Error("لا يمكن ترك الاسم فارغاً");
    }
    const grades = [grade1Input.value, grade2Input.value, grade3Input.value];
    const student = new Student(nextId, name, grades, attendanceInput.value);
    studentsList.push(student);
    nextId++;
    renderStudents();
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};
mercyBtn.onclick = function () {
  const struggling = studentsList.filter(function (s) {
    const avg = s.getAverage();
    return avg >= 40 && avg < 50;
  });
  const afterMercy = struggling.map(function (s) {
    return { name: s.name, oldAverage: s.getAverage(), newAverage: s.getAverage() + 5 };
  });
  const total = afterMercy.reduce(function (acc, s) {
    return acc + s.newAverage;
  }, 0);
  if (afterMercy.length === 0) {
    reportBox.innerHTML = `<p>لا يوجد طلاب متعثرين.</p>`;
    return;
  }
  const mercyAverage = total / afterMercy.length;
  reportBox.innerHTML = `
    <p>عدد الطلاب المتعثرين: <strong>${afterMercy.length}</strong></p>
    <p>الأسماء: ${afterMercy.map((s) => escapeHtml(s.name)).join("، ")}</p>
    <p>المتوسط العام بعد الرأفة: <strong>${mercyAverage.toFixed(2)}</strong></p>`;
};