const tracks = [
  { title: 'SoundHelix Song 1', artist: 'Demo Track', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { title: 'SoundHelix Song 2', artist: 'Demo Track', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { title: 'SoundHelix Song 3', artist: 'Demo Track', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
];
const audio = document.getElementById('audio');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const playButton = document.getElementById('play');
const progress = document.getElementById('progress');
const playlist = document.getElementById('playlist');
let currentTrack = 0;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}
function loadTrack(index) {
  currentTrack = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrack];
  title.textContent = track.title;
  artist.textContent = track.artist;
  audio.src = track.src;
  [...playlist.children].forEach((item, i) => item.classList.toggle('active', i === currentTrack));
  progress.value = 0;
}
tracks.forEach((track, index) => {
  const item = document.createElement('li');
  item.textContent = `${index + 1}. ${track.title}`;
  item.addEventListener('click', () => { loadTrack(index); playTrack(); });
  playlist.appendChild(item);
});
async function playTrack() {
  try { await audio.play(); playButton.textContent = '❚❚'; }
  catch { playButton.textContent = '▶'; alert('The track could not be played. Check your internet connection and try again.'); }
}
function pauseTrack() { audio.pause(); playButton.textContent = '▶'; }
playButton.addEventListener('click', () => audio.paused ? playTrack() : pauseTrack());
document.getElementById('previous').addEventListener('click', () => { loadTrack(currentTrack - 1); playTrack(); });
document.getElementById('next').addEventListener('click', () => { loadTrack(currentTrack + 1); playTrack(); });
audio.addEventListener('timeupdate', () => {
  if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
  document.getElementById('current').textContent = formatTime(audio.currentTime);
});
audio.addEventListener('loadedmetadata', () => document.getElementById('duration').textContent = formatTime(audio.duration));
audio.addEventListener('ended', () => { loadTrack(currentTrack + 1); playTrack(); });
progress.addEventListener('input', () => { if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration; });
document.getElementById('volume').addEventListener('input', event => { audio.volume = Number(event.target.value); });
audio.volume = 0.8;
loadTrack(0);
