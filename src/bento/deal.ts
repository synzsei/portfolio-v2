import brandSvg from './bento-mark.svg?raw'

const gather = 420
const fanned = 620
const travel = 820
const reveal = 340
const glide = 'cubic-bezier(0.22, 0.9, 0.24, 1)'

// Opens the page as a deck: the cards stack up, fan out, then each one flies to a tile and grows
// into it. The cards are stand-ins above the real tiles, so the grid's layout never changes.
export function deal(board: HTMLElement) {
  const tiles = Array.from(board.querySelectorAll<HTMLElement>('.tile'))
  if (!tiles.length || document.hidden) return
  // The usual entrance would replay on top of this one.
  board.classList.add('dealt')

  const area = board.getBoundingClientRect()
  const width = Math.min(150, innerWidth * 0.3)
  const height = width * 1.4
  const left = (area.width - width) / 2
  const top = innerHeight / 2 - area.top - height / 2
  const middle = (tiles.length - 1) / 2
  const angle = Math.min(8, 56 / tiles.length)
  const stagger = Math.min(75, 640 / tiles.length)

  const deck = document.createElement('div')
  deck.className = 'deck'
  deck.setAttribute('aria-hidden', 'true')
  const running: Animation[] = []
  const last = tiles.map((tile, i) => {
    const card = document.createElement('div')
    const back = document.createElement('div')
    card.className = 'dealCard'
    back.innerHTML = brandSvg
    card.append(back)
    // The first tile's card is on top and leaves first.
    card.style.zIndex = String(tiles.length - i)
    deck.append(card)

    const to = tile.getBoundingClientRect()
    const depth = (tiles.length - 1 - i) * -1.5
    const at = (x: number, y: number, w: number, h: number, turn: number) => ({
      transform: `translate(${x}px, ${y}px) rotate(${turn}deg)`,
      width: w + 'px',
      height: h + 'px',
    })
    const stack = at(left, top + depth, width, height, (i % 3) - 1)
    const fan = at(
      left + (i - middle) * width * 0.1,
      top + Math.abs(i - middle) ** 1.6 * 1.6,
      width,
      height,
      (i - middle) * angle,
    )
    const rest = at(to.left - area.left, to.top - area.top, to.width, to.height, 0)
    const leave = fanned + gather + i * stagger
    const land = leave + travel * 0.72
    running.push(
      card.animate(
        [
          { ...at(left, top + 46, width, height, 0), opacity: 0 },
          { ...stack, opacity: 1, offset: 0.4, easing: 'ease-in-out' },
          { ...stack, opacity: 1, offset: 0.55, easing: glide },
          { ...fan, opacity: 1 },
        ],
        { duration: fanned + gather - 120, fill: 'both', easing: 'ease-out' },
      ),
      card.animate([fan, rest], {
        delay: leave,
        duration: travel,
        fill: 'forwards',
        easing: glide,
      }),
      back.animate([{ opacity: 1 }, { opacity: 0 }], {
        delay: leave + travel * 0.2,
        duration: travel * 0.45,
        fill: 'forwards',
      }),
      tile.animate([{ opacity: 0 }, { opacity: 1 }], {
        delay: land,
        duration: reveal,
        fill: 'backwards',
      }),
    )
    const fade = card.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: land + reveal * 0.5,
      duration: reveal,
      fill: 'forwards',
    })
    running.push(fade)
    return fade
  })
  board.append(deck)

  function finish() {
    removeEventListener('resize', finish)
    running.forEach((a) => a.cancel())
    deck.remove()
  }
  // Tile positions are only right for the size they were measured at.
  addEventListener('resize', finish)
  void Promise.allSettled(last.map((a) => a.finished)).then(finish)
  return finish
}
