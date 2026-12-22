// Tema claro/escuro. Sem escolha salva, segue o sistema. O script inline no
// <head> aplica o tema antes da primeira pintura; aqui ficam o botão e as mudanças.
const KEY = 'theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

const systemTheme = () => (media.matches ? 'dark' : 'light')

// O localStorage lança erro quando o navegador bloqueia o armazenamento.
function savedTheme() {
  try {
    const theme = localStorage.getItem(KEY)
    return theme === 'dark' || theme === 'light' ? theme : null
  } catch {
    return null
  }
}

function saveTheme(theme) {
  try {
    // Escolha igual à do sistema não é guardada: o site volta a acompanhá-lo.
    if (theme === systemTheme()) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, theme)
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
}

export function initTheme() {
  const root = document.documentElement
  const button = document.querySelector('#theme-toggle')

  function apply(theme) {
    root.classList.toggle('dark', theme === 'dark')
    button.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro',
    )
  }

  button.addEventListener('click', () => {
    const theme = root.classList.contains('dark') ? 'light' : 'dark'
    saveTheme(theme)
    apply(theme)
  })

  media.addEventListener('change', () => {
    const theme = savedTheme() ?? systemTheme()
    saveTheme(theme)
    apply(theme)
  })

  // Tema trocado em outra aba.
  window.addEventListener('storage', () => apply(savedTheme() ?? systemTheme()))

  apply(savedTheme() ?? systemTheme())
}
