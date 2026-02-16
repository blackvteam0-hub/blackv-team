// قائمة الإيميلات المسموح لها
const allowedEmails = [
  "otech2021@gmail.com",
  "admin2@gmail.com",
  "admin3@gmail.com",
  "admin4@gmail.com",
  "admin5@gmail.com"
];

let generatedCode = null;
let currentEmail = null;

function sendCode() {
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message");

  if (allowedEmails.includes(email)) {
    // توليد كود عشوائي 6 أرقام
    generatedCode = Math.floor(100000 + Math.random() * 900000);
    currentEmail = email;

    // إرسال الكود عبر EmailJS
    emailjs.send("service_7a2yass","template_0qnu4la",{
      to_email: email,
      code: generatedCode
    }).then(() => {
      message.style.color = "lightgreen";
      message.textContent = "✅ Verification code sent to your email!";
      document.getElementById("verifyBox").style.display = "block";
    }).catch(err => {
      message.style.color = "red";
      message.textContent = "❌ Error sending email: " + err;
    });
  } else {
    message.style.color = "red";
    message.textContent = "check your email and try fuck your self";
  }
}

function verifyCode() {
  const enteredCode = document.getElementById("verifyCode").value.trim();
  const message = document.getElementById("message");

  if (enteredCode == generatedCode) {
    message.style.color = "lightgreen";
    message.textContent = "✅ Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "admin.html"; // صفحة الادمن
    }, 3000);
  } else {
    message.style.color = "red";
    message.textContent = "❌ Invalid code";
  }
}