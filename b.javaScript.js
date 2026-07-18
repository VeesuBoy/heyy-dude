alert("🎉 Happy Birthday ❤️");

setInterval(function(){

document.title="🎂 Happy Birthday 🎉";

},1000);
// Welcome Message
window.onload = function () {
    alert("🎉 Welcome Dear Friend ❤️");
};

// Music Play / Pause
function playMusic() {
    let music = document.getElementById("music");

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}