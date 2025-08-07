(function () {
  const iframe = document.createElement("iframe");
  iframe.src = "https://h-platform.vercel.app/"; // your deployed form URL
  iframe.width = "100%";
  iframe.height = "600px";
  iframe.style.border = "none";
  document.getElementById("my-form-container").appendChild(iframe);
})();
