document.addEventListener("DOMContentLoaded", function () {
  var speech = new SpeechSynthesisUtterance();

  speech.lang = "en";

  var teamMembersBehind = document.querySelectorAll(".team-member-behind");
  var teamMembersFront = document.querySelectorAll(".team-member");
  var fullscreenContaner = document.querySelector(".fullscreen-container");
  var fullscreenClose = document.getElementById("fullscreen-close");

  teamMembersFront.forEach(function (member) {
    member.addEventListener("click", function () {
      if (member.classList.contains("flip")) {
        setTimeout(() => {
          member.classList.remove("flip");
        }, 1000);
      } else {
        member.classList.add("flip");
      }
    });
  });

  teamMembersBehind.forEach(function (member) {
    member.addEventListener("click", function () {
      var imgSrc = this.parentElement.querySelector(
        ".team-member-front img"
      ).src;
      document.getElementById("fullscreen-image").src = imgSrc;
      fullscreenContaner.classList.add("fullscreen-active");
      var name = this.parentElement.parentElement.getAttribute("name");
      speech.text = name;
      window.speechSynthesis.speak(speech);
    });
  });

  fullscreenClose.addEventListener("click", () => {
    fullscreenContaner.classList.remove("fullscreen-active");
  });
});
