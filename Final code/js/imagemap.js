window.addEventListener("load", setMapWidth);
window.addEventListener("resize", setMapWidth);

function setMapWidth() {
  var imageMap = document.querySelector(".image-map");
  var leftArea = document.querySelector("#left-area");
  var middleArea = document.querySelector("#middle-area");
  var rightArea = document.querySelector("#right-area");
  var imageMapWidth = imageMap.offsetWidth;
  var imageMapHeight = imageMap.offsetHeight;
  var thirdImageMapWidth = imageMapWidth / 3;

  leftArea.coords = `0,0,${thirdImageMapWidth},${imageMapHeight}`;

  middleArea.coords = `${thirdImageMapWidth},0,${
    2 * thirdImageMapWidth
  },${imageMapHeight}`;

  rightArea.coords = `${
    2 * thirdImageMapWidth
  },0,${imageMapWidth},${imageMapHeight}`;
}
setMapWidth();
