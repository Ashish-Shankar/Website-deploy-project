const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
  message.innerText =
    "🎉 JavaScript is working! Website deployed successfully on EC2.";
});
