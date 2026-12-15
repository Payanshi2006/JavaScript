let form = document.getElementById("studentForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let rollNumber = document.getElementById("rollNumber").value;
  let age = document.getElementById("age").value;
  let department = document.getElementById("department").value;
  let semester = document.getElementById("semester").value;

  document.getElementById("output").innerHTML = `
        <h3>Student Details</h3>

        <p><b>First Name:</b> ${firstName}</p>
        <p><b>Last Name:</b> ${lastName}</p>
        <p><b>Roll Number:</b> ${rollNumber}</p>
        <p><b>Age:</b> ${age}</p>
        <p><b>Department:</b> ${department}</p>
        <p><b>Semester:</b> ${semester}</p>
    `;
});
