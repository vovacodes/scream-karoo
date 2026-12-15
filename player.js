const video = document.querySelector('video')
const toggle = document.querySelector('#toggle')
const seek = document.querySelector('#seek')
const elapsed = document.querySelector('#elapsed')
const share = document.querySelector('#share')
const link = document.querySelector('.download a').href

function playbackState() {
  toggle.classList.toggle('playing', !video.paused)
  toggle.setAttribute('aria-label', video.paused ? 'Play preview' : 'Pause preview')
}

function progress() {
  const t = video.currentTime || 0
  if (Number.isFinite(video.duration)) seek.max = video.duration
  seek.value = t
  seek.style.setProperty('--progress', (t / seek.max) * 100 + '%')
  elapsed.textContent = '0:' + String(Math.floor(t)).padStart(2, '0')
}

function play() {
  video.play().catch(playbackState)
}

function switchPlayback() {
  if (video.paused) play()
  else video.pause()
}

toggle.hidden = seek.hidden = false
video.addEventListener('play', playbackState)
video.addEventListener('pause', playbackState)
video.addEventListener('loadedmetadata', progress)
video.addEventListener('timeupdate', progress)
video.addEventListener('click', switchPlayback)
toggle.addEventListener('click', switchPlayback)
seek.addEventListener('input', () => {
  video.currentTime = Number(seek.value)
  progress()
})
const motion = matchMedia('(prefers-reduced-motion: reduce)')
if (!motion.matches && !navigator.connection?.saveData) play()
motion.addEventListener('change', () => { if (motion.matches) video.pause() })

if (navigator.share || navigator.clipboard) {
  share.hidden = false
  share.textContent = navigator.share ? 'Share link' : 'Copy link'
  share.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({ url: link })
      else {
        await navigator.clipboard.writeText(link)
        share.textContent = 'Copied!'
        setTimeout(() => { share.textContent = 'Copy link' }, 2500)
      }
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt('Copy the APK link', link)
    }
  })
}
function showPrivacy() {
  if (location.hash === '#privacy') document.querySelector('#privacy').open = true
}
window.addEventListener('hashchange', showPrivacy)
showPrivacy()
