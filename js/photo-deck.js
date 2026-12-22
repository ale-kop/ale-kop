// Baralho de fotos: o clique tira a carta de cima e a coloca no fim. A posição
// de cada carta vem da ordem no HTML (.deck-card:nth-child em css/style.css).
const LEAVE_MS = 300 // igual à duração da transição de .deck-card

export function initPhotoDeck() {
  const deck = document.querySelector('#photo-deck')
  if (!deck) return // a 404 não tem baralho

  let leaving = false

  deck.addEventListener('click', () => {
    if (leaving) return
    leaving = true

    const card = deck.firstElementChild
    card.classList.add('is-leaving')

    setTimeout(() => {
      card.classList.remove('is-leaving')
      deck.append(card)
      leaving = false
    }, LEAVE_MS)
  })
}
