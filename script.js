function greetUser() {
  document.body.style.backgroundColor = "#f202ce";
  document.body.style.color = "#4cff00";
  document.getElementById("head").style.color = "#4cff00";
  const name = document.getElementById("username").value;
  const greeting = document.getElementById("greeting");

  if (name.trim() === "") {
    greeting.innerText = "Enter your name.";
  } else {
    const now = new Date().toLocaleString();
    greeting.innerText = `Hello, ${name}! Welcome to Hannah's website. Current time: ${now}`;
  }
}
