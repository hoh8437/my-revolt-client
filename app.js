const messagesContainer = document.getElementById("messages");
const input = document.getElementById("messageInput");
const callButton = document.getElementById("callButton");

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `
      <div class="author">You</div>
      <div class="content">${input.value}</div>
    `;
    messagesContainer.appendChild(div);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    input.value = "";
  }
});

callButton.addEventListener("click", () => {
  alert("زر الاتصال شكلي فقط. الاتصال الحقيقي يحتاج WebRTC + سيرفر.");
});