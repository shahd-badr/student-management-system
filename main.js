let students = [];

class Student {
  #id;
  #name;
  #grades;
  #attendance;

  constructor(id, name, grades, attendance) {
    this.#id = id;
    this.#name = name;
    this.grades = grades;
    this.attendance = attendance;
  }

  // Validate Grades
  set grades(value) {
    if (!Array.isArray(value) || value.length !== 3) {
      throw new Error("يجب إدخال ثلاث درجات");
    }

    for (let grade of value) {
      if (grade === "" || isNaN(grade) || grade < 0 || grade > 100) {
        throw new Error("الدرجات يجب أن تكون من 0 إلى 100");
      }
    }

    this.#grades = value;
  }

  // Validate Attendance
  set attendance(value) {
    if (value === "" || isNaN(value) || value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
    }

    this.#attendance = value;
  }

  // Getters
  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get grades() {
    return this.#grades;
  }

  get attendance() {
    return this.#attendance;
  }

  // Calculate Average
  calculateAverage() {
    let total = this.#grades.reduce((sum, grade) => sum + Number(grade), 0);

    return total / this.#grades.length;
  }

  // Calculate Grade
  getGrade() {
    let average = this.calculateAverage();

    if (average >= 90) {
      return "A";
    } else if (average >= 80) {
      return "B";
    } else if (average >= 70) {
      return "C";
    } else if (average >= 60) {
      return "D";
    } else if (average >= 50) {
      return "E";
    } else {
      return "F";
    }
  }

  // Final Result
  getFinalResult() {
    if (this.calculateAverage() >= 50 && this.#attendance >= 75) {
      return "ناجح";
    } else {
      return "يحتاج مراجعة";
    }
  }
}
let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addStudentBtn = document.getElementById("addStudentBtn");

addStudentBtn.addEventListener("click", function () {
  try {
    errorMessage.style.display = "none";

    let name = studentName.value;

    if (name.trim() === "") {
      throw new Error("من فضلك أدخل اسم الطالب");
    }

    let grades = [grade1.value, grade2.value, grade3.value];

    let attendanceValue = attendance.value;

    let student = new Student(
      students.length + 1,
      name,
      grades,
      attendanceValue,
    );

    students.push(student);

    displayStudents();

    updateStatistics();

    studentName.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendance.value = "";
  } catch (error) {
    errorMessage.textContent = error.message;
    errorMessage.style.display = "block";
  }
});
let studentsList = document.getElementById("studentsList");
let totalStudents = document.getElementById("totalStudents");
let passedStudents = document.getElementById("passedStudents");
let reviewStudents = document.getElementById("reviewStudents");
let successRate = document.getElementById("successRate");

let mercyBtn = document.getElementById("mercyBtn");

let errorMessage = document.getElementById("errorMessage");
let mercyReport = document.getElementById("mercyReport");

function displayStudents() {
  studentsList.innerHTML = "";

  students.forEach(function (student) {
    let row = document.createElement("tr");

    let data = [
      student.id,
      student.name,
      student.grades[0],
      student.grades[1],
      student.grades[2],
      student.calculateAverage().toFixed(2),
      student.attendance,
      student.getGrade(),
      student.getFinalResult(),
    ];

    data.forEach(function (value) {
      let cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    studentsList.appendChild(row);
  });
}
function updateStatistics() {
  let total = students.length;

  let passed = students.filter(function (student) {
    return student.getFinalResult() === "ناجح";
  }).length;

  let review = total - passed;

  let percentage = 0;

  if (total > 0) {
    percentage = (passed / total) * 100;
  }

  totalStudents.textContent = total;
  passedStudents.textContent = passed;
  reviewStudents.textContent = review;
  successRate.textContent = percentage.toFixed(1) + "%";
}

mercyBtn.addEventListener("click", function () {
  // اختيار الطلاب المستحقين للرأفة
  let mercyStudents = students.filter(function (student) {
    let average = student.calculateAverage();

    return average >= 40 && average < 50;
  });

  // إضافة 5 درجات للمتوسط
  let studentsAfterMercy = mercyStudents.map(function (student) {
    return student.calculateAverage() + 5;
  });

  // حساب عدد الطلاب المستحقين
  let mercyCount = mercyStudents.length;

  // حساب مجموع المتوسطات بعد الرأفة
  let totalAfterMercy = studentsAfterMercy.reduce(function (sum, average) {
    return sum + average;
  }, 0);

  // حساب المتوسط العام بعد الرأفة
  let averageAfterMercy = 0;

  if (mercyCount > 0) {
    averageAfterMercy = totalAfterMercy / mercyCount;
  }

  // استخراج أسماء الطلاب
  let mercyNames = mercyStudents.map(function (student) {
    return student.name;
  });

  // عرض التقرير
  if (mercyCount === 0) {
    mercyReport.textContent = "لا يوجد طلاب مستحقون للرأفة";
  } else {
   mercyReport.innerHTML = `
    <h5>تقرير لجنة الرأفة</h5>
    <p>عدد الطلاب المستحقين: ${mercyCount}</p>
    <p>أسماء الطلاب: <span id="mercyNames"></span></p>
    <p>متوسط الدرجات بعد الرأفة: ${averageAfterMercy.toFixed(2)}</p>
`;

document.getElementById("mercyNames").textContent =
    mercyNames.join("، ");
});
