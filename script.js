function sayHello() {
  let name = document.getElementById("nameInput").value;
  document.getElementById("message").innerText = "Hello, " + name + "! Thank you for your message.";
}
