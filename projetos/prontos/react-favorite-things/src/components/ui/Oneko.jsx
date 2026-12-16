import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import catSprites from '../../assets/cat-sprites.png'

// cells of the 5×5 sheet of 56px sprites, as [column, row]; every sprite faces left,
// stands on the bottom edge of its cell and is mirrored when the cat heads right
const sprites = {
  walk: [[2, 0], [3, 0], [0, 0], [2, 4]],
  crouch: [[1, 2]],
  leap: [[0, 1]],
  dive: [[0, 4]],
  reach: [[2, 3]],
  land: [[1, 4]],
  sit: [[0, 3]],
  lick: [[3, 3], [0, 3]],
  groom: [[4, 4]],
  sleep: [[2, 2]],
  stretch: [[4, 0]],
  roll: [[0, 2]],
  gaze: [[4, 3]],
}

// what the cat gets up to at either end of the stairs, as [pose, ms]
const routines = [
  [['sit', 700], ['sleep', 6000], ['stretch', 900]],
  [['sit', 600], ['lick', 2400], ['groom', 1800], ['sit', 600]],
  [['crouch', 300], ['roll', 2400], ['sit', 600]],
  [['sit', 600], ['gaze', 2400], ['sit', 600]],
]

const SIZE = 56
const MARGIN = 24 // px kept between the cat's middle and a tile's end
const WALK_SPEED = 70 // px per second
const STRIDE = 10 // px walked per walking frame
const POSE_FRAME = 300 // ms per frame of the other animated poses
const CROUCH_MS = 250
const JUMP_MS = 650
const LAND_MS = 200
const HOP = 18 // px a jump rises above the higher of its two ends

const Cat = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: ${SIZE}px;
  height: ${SIZE}px;
  background: url(${catSprites}) 0 0 / ${SIZE * 5}px ${SIZE * 5}px no-repeat;
  image-rendering: pixelated;
  pointer-events: none;

  /* the staircase only exists on wide screens */
  @media (max-width: 899px) {
    display: none;
  }
`

// height at time t (0 to 1) of a jump from y0 to y1 under constant gravity,
// peaking HOP px above the higher end
function arc(y0, y1, t) {
  const rise = y0 - Math.min(y0, y1) + HOP
  const drop = y1 - y0
  const v = -2 * rise - 2 * Math.sqrt(rise * rise + rise * drop)
  return y0 + v * t + (drop - v) * t * t
}

// The cat walks along the top edges of the staircase tiles, from Movies down to Books
// and back, jumping from tile to tile and taking a break at each end.
// `stageRef` is the positioned element around the grid.
export default function Oneko({ stageRef }) {
  const catRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const cat = catRef.current
    if (!stage || !cat) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // spots on each tile's top edge: where the cat gets on it, then its right end
    let route = []
    let at = 0 // spot the cat is at, or leaving
    let dir = 1 // 1 heads down the stairs, -1 back up
    let phase = 'walk'
    let clock = 0 // ms spent in the current phase
    let routine = []
    let walked = 0 // px walked, so the stride keeps pace with the ground
    let flip = 1
    let x = null
    let y = null

    // offsets ignore transforms, so the tiles' entrance animation doesn't skew the route
    function measure() {
      route = []
      stage.querySelectorAll('li').forEach((li, i, tiles) => {
        const top = li.offsetTop
        const above = tiles[i - 1]
        // each tile below the first is reached by jumping off the right end of the one above
        const on = above ? above.offsetLeft + above.offsetWidth + MARGIN : li.offsetLeft + MARGIN
        route.push([on, top], [li.offsetLeft + li.offsetWidth - MARGIN, top])
      })
      if (!route.length) return
      if (x === null) [x, y] = route[0]
      at = Math.min(at, route.length - 1)
      if (reduced) {
        [x, y] = route[0]
        draw('sleep')
      }
    }

    function draw(pose, frame = 0) {
      const cells = sprites[pose]
      const [col, row] = cells[frame % cells.length]
      cat.style.backgroundPosition = `${-col * SIZE}px ${-row * SIZE}px`
      // stand on the edge: feet a few px into the tile's border
      cat.style.transform = `translate(${Math.round(x - SIZE / 2)}px, ${Math.round(y - SIZE + 3)}px) scaleX(${flip})`
    }

    function go(next) {
      phase = next
      clock = 0
    }

    // walks and jumps alternate along the route; at either end, rest and turn around
    function arrive() {
      at += dir
      ;[x, y] = route[at]
      if (at + dir < 0 || at + dir >= route.length) {
        dir = -dir
        routine = [...routines[Math.floor(Math.random() * routines.length)]]
        return go('rest')
      }
      go(phase === 'walk' ? 'crouch' : 'land')
    }

    function step(dt) {
      if (route.length < 2) return
      clock += dt
      const [fromX, fromY] = route[at]
      const [toX, toY] = route[at + dir]

      if (phase === 'rest') {
        if (clock >= routine[0][1]) {
          routine.shift()
          clock = 0
          if (!routine.length) return go('walk')
        }
        return draw(routine[0][0], Math.floor(clock / POSE_FRAME))
      }

      if (phase === 'walk') {
        flip = toX > x ? -1 : 1
        const left = Math.abs(toX - x)
        const move = Math.min(left, (WALK_SPEED * dt) / 1000)
        x += Math.sign(toX - x) * move
        y = toY
        walked += move
        if (move >= left) return arrive()
        return draw('walk', Math.floor(walked / STRIDE))
      }

      if (phase === 'crouch') {
        if (clock >= CROUCH_MS) go('jump')
        return draw('crouch')
      }

      if (phase === 'jump') {
        const t = Math.min(clock / JUMP_MS, 1)
        flip = toX > fromX ? -1 : 1
        x = fromX + (toX - fromX) * t
        y = arc(fromY, toY, t)
        if (t >= 1) return arrive()
        const rising = arc(fromY, toY, t + 0.01) < y
        // leaping off and diving down the stairs; reaching up and pulling in on the way back
        const pose = toY > fromY ? (rising ? 'leap' : 'dive') : rising ? 'reach' : 'leap'
        return draw(pose)
      }

      // phase === 'land'
      if (clock >= LAND_MS) go('walk')
      draw('land')
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    if (reduced) return () => observer.disconnect()

    step(0)
    let last = performance.now()
    let frameId = requestAnimationFrame(function loop(now) {
      // a frame's timestamp is when the frame began, so the first one can predate `last`;
      // and a hidden tab pauses the loop, so don't let the cat teleport when it comes back
      step(Math.min(Math.max(now - last, 0), 100))
      last = now
      frameId = requestAnimationFrame(loop)
    })

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [stageRef])

  return <Cat ref={catRef} aria-hidden="true" />
}
