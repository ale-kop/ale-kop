import { initPhotoDeck } from './photo-deck.js'
import { initTheme } from './theme.js'

initTheme()
initPhotoDeck()

document.querySelector('#year').textContent = new Date().getFullYear()
