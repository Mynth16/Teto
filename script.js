function changeText() {
  document.getElementById("welcome").innerHTML = "Kasane Teto says hello! 🎵";
}

function randomSong() {
  const songs = [
    "Science",
    "Rot For Clout",
    "Birdbrain",
    "Minimum Rage",
    "Machine Love",
    "Cadmium Colors",
    "Regret Rock",
    "I Can't Decide",
    "Mesmerizer",
    "Spoken For"
  ];

  const pick = songs[Math.floor(Math.random() * songs.length)];
  document.getElementById("song").innerHTML = "🎶 Listen to: " + pick;
}