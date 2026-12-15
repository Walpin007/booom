const track = document.querySelector('#bgm')
let enabled = true
let started = false
try { enabled = localStorage.getItem('night-market:music') !== 'off' } catch {}

function render() {
  const playing = !track.paused && !track.error
  document.querySelectorAll('.music').forEach(button => {
    button.setAttribute('aria-pressed',String(playing))
    const label = playing ? '배경음악 끄기' : track.error ? '배경음악 다시 시도' : '배경음악 켜기'
    button.title = label
    button.setAttribute('aria-label',label)
  })
}
async function play() {
  if (track.error) track.load()
  try { await track.play() } catch { render() }
}
for (const event of ['play','pause','error','playing']) track.addEventListener(event,render)
document.addEventListener('click',event=>{
  if (event.target.closest('.music')) {
    started = true
    enabled = track.paused || !!track.error
    if (enabled) play()
    else track.pause()
    try { localStorage.setItem('night-market:music',enabled?'on':'off') } catch {}
  } else if (!started && enabled) {
    started = true
    play()
  }
},true)
render()
