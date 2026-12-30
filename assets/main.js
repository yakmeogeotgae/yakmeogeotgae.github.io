// 화이트/다크 모드. 처음 값은 index.html의 <head>에서 정한다
const html = document.documentElement
const themeButton = document.querySelector('.theme')
const darkImages = document.querySelectorAll('source[media]')
const system = matchMedia('(prefers-color-scheme: dark)')

function setTheme(dark) {
  html.dataset.theme = dark ? 'dark' : 'light'
  themeButton.setAttribute('aria-label', dark ? '화이트 모드로 바꾸기' : '다크 모드로 바꾸기')
  // 앱 화면 이미지도 고른 모드에 맞춘다
  darkImages.forEach((source) => { source.media = dark ? 'all' : 'not all' })
}
setTheme(html.dataset.theme === 'dark')

themeButton.addEventListener('click', () => {
  const dark = html.dataset.theme !== 'dark'
  setTheme(dark)
  try { localStorage.setItem('yak-theme', dark ? 'dark' : 'light') } catch {}
})
system.addEventListener('change', (e) => {
  let saved
  try { saved = localStorage.getItem('yak-theme') } catch {}
  if (!saved) setTheme(e.matches)
})

// 눌러 보는 예시
const demo = document.querySelector('.demo')
const button = demo.querySelector('button')
const mascot = demo.querySelector('.demo-mascot')
const state = demo.querySelector('.demo-row small')
const toast = demo.querySelector('.demo-toast')
const paws = [
  [-150, -70, -30], [-96, -128, -12], [-20, -150, 8],
  [66, -132, 20], [138, -84, 34], [160, -4, 48],
]
let given = false

button.addEventListener('click', () => {
  given = !given
  demo.classList.toggle('done', given)
  mascot.src = `/assets/intro/${given ? 'mascot_cheer_sticker' : 'mascot_happy_sticker'}.svg`
  state.textContent = given ? '콩이 · 먹임' : '콩이 · 오후 8:00'
  button.textContent = given ? '되돌리기' : '먹였어요'
  toast.textContent = given ? '콩이 심장약을 먹였어요. 가족에게 알렸어요' : ''
  demo.querySelectorAll('.paw').forEach((el) => el.remove())
  if (!given) return
  paws.forEach(([x, y, r], i) => {
    const img = new Image()
    img.src = '/assets/intro/paw.svg'
    img.alt = ''
    img.className = 'paw'
    img.style.cssText = `--x:${x}px;--y:${y}px;--r:${r}deg;--d:${i * 40}ms`
    demo.append(img)
  })
})

// 화면에 들어올 때 나타나는 효과. 스크립트가 없으면 처음부터 모두 보인다
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('shown')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  document.querySelector('.si').classList.add('animate')
}
