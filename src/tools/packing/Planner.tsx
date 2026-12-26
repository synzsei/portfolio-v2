import { CubeImage } from './CubeImage'
import {
  useSyncExternalStore,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  ArrowRight,
  RotateCcw,
  Ruler,
  Luggage,
  Backpack,
  Briefcase,
  Layers,
  Box,
  Scan,
  X,
  Footprints,
  Shirt,
  Camera,
  PackageOpen,
} from 'lucide-react'
import { SectionHeader } from '../../components/SectionHeader'
import { ProductCard } from '../ProductCard'
import { fit, valid, type Item, type Size, type Placement } from './fit'
import { searches } from './amazon'
import { catalog, type Kit } from './catalog'
import carry from './carry.webp?url'
import pack from './pack.webp?url'
import checked from './checked.webp?url'
import '@fontsource-variable/inter'
import '../../components/section-layout.css'
import './planner.css'

const bags = [
  {
    name: 'Backpack',
    scene: 'forest',
    illustration: pack,
    icon: Backpack,
    size: [4200, 2800, 1500],
  },
  {
    name: 'Carry-on',
    scene: 'dunes',
    illustration: carry,
    icon: Luggage,
    size: [5400, 3800, 1200],
  },
  {
    name: 'Checked',
    scene: 'city',
    illustration: checked,
    icon: Briefcase,
    size: [6800, 4500, 1800],
  },
] satisfies {
  name: string
  scene: string
  illustration: string
  icon: typeof Backpack
  size: Size
}[]
const extras = [
  { name: 'None', icon: PackageOpen, size: [0, 0, 0] },
  { name: 'Shoes', icon: Footprints, size: [3000, 1500, 1100] },
  { name: 'Toiletries', icon: Shirt, size: [2100, 1200, 800] },
  { name: 'Camera', icon: Camera, size: [1800, 1500, 1000] },
] satisfies { name: string; icon: typeof Camera; size: Size }[]
const units = ['cm', 'in']
const styles = ['Standard', 'Compression', 'My cubes']
const sample: Size = [2400, 1700, 800]
const slider = (active: number, count: number) =>
  ({ '--active': active, '--count': count }) as CSSProperties
const display = (v: number, unit: number) =>
  Number((v / (unit ? 254 : 100)).toFixed(3))
function Measurements({
  name,
  size,
  unit,
  update,
}: {
  name: string
  size: Size
  unit: number
  update: (s: Size) => void
}) {
  return (
    <div className="options" role="group" aria-label={name}>
      {['Length', 'Width', 'Depth'].map((axis, i) => (
        <label key={axis}>
          {axis}
          <span>
            <input
              type="number"
              inputMode="decimal"
              step="any"
              min="0"
              aria-label={name + ' ' + axis + ' in ' + units[unit]}
              value={size[i] ? display(size[i], unit) : ''}
              onChange={(e) => {
                const next: Size = [...size]
                next[i] = Math.round(
                  Number(e.target.value) * (unit ? 254 : 100),
                )
                update(next)
              }}
            />
            {units[unit]}
          </span>
        </label>
      ))}
    </div>
  )
}
const colors = ['#ffc26e', '#7ad2be', '#b6abfa', '#ffaaaa']

function Diagram({
  size: [length, width],
  placed,
  unit,
  unused,
  scale,
}: {
  size: Size
  placed: Placement[]
  unit: number
  unused: Item[]
  scale: number
}) {
  return (
    <figure className="plan">
      <svg
        className="floor"
        role="img"
        aria-label="Top view of the compartment. Numbers match the pieces below."
        viewBox={`0 0 ${length} ${width}`}
      >
        <rect
          width={length}
          height={width}
          fill="white"
          stroke="var(--accent)"
          strokeDasharray={length / 50}
          strokeWidth={length / 160}
        />
        {placed.map(({ x, y, size: [l, w] }, i) => (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={l}
              height={w}
              rx={Math.min(l, w) * 0.09}
              fill={colors[i]}
              stroke="#493328"
              strokeWidth={length / 240}
            />
            <rect
              x={x + l * 0.045}
              y={y + w * 0.06}
              width={l * 0.91}
              height={w * 0.88}
              rx={Math.min(l, w) * 0.07}
              stroke="#49332888"
              fill="#ffffff25"
              strokeDasharray={length / 75}
              strokeWidth={length / 320}
            />
            <text
              x={x + l / 2}
              y={y + w / 2}
              fontSize={Math.min(l / 2, w / 2, length / 17)}
              fill="#39251f"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        Top view · {display(length, unit)} × {display(width, unit)}{' '}
        {units[unit]}
      </figcaption>
      <small>Length × width × depth · {units[unit]}</small>
      <ul>
        {[...placed, ...unused].map(({ name, size }, i) => {
          const included = i < placed.length
          const color = included ? colors[i] : '#e1dedb'
          const Icon = extras.find((e) => e.name === name)?.icon

          return (
            <li key={name}>
              <span className="piece-number" style={{ background: color }}>
                {included ? i + 1 : '–'}
              </span>
              {Icon ? (
                <Icon className="reserved-icon" />
              ) : (
                <CubeImage size={size} scale={scale} color={color} />
              )}
              <div>
                <b>{name}</b>
                {!included && <em>Left out</em>}
                {Icon && <em>Reserved</em>}
                <div>{size.map((v) => display(v, unit)).join(' × ')}</div>
              </div>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
type Panel = 'Size guide' | 'How it works' | 'Your packing plan'
// Astro renders the carry-on first. Read a shared scene URL after hydration.
const subscribe = () => () => {}
function urlBag() {
  const scene = new URLSearchParams(location.search).get('scene')
  const index = bags.findIndex((b) => b.scene === scene)
  return index < 0 ? 1 : index
}
export default function Planner() {
  const initial = useSyncExternalStore(subscribe, urlBag, () => 1)
  const [selection, setBag] = useState<number>()
  const bag = selection ?? initial
  const [edited, setDims] = useState<Size>()
  const dims = edited ?? bags[bag].size
  const [reserve, setReserve] = useState(0),
    [extra, setExtra] = useState<Size>(extras[0].size)
  const [style, setStyle] = useState(0),
    [owned, setOwned] = useState<Size[]>([sample])
  const [unit, setUnit] = useState(0),
    [margin, setMargin] = useState(100)
  const [flat, toggle] = useState(false),
    [panel, setPanel] = useState<Panel>('Size guide')
  const dialog = useRef<HTMLDialogElement>(null)
  function show(value: Panel) {
    setPanel(value)
    dialog.current?.showModal()
  }
  function choose(i: number) {
    setBag(i)
    setDims(undefined)
    toggle(false)
    history.replaceState(null, '', '?scene=' + bags[i].scene)
  }
  function reset() {
    choose(1)
    setReserve(0)
    setUnit(0)
    setStyle(0)
    setMargin(100)
    setOwned([sample])
  }
  const fixed = reserve
    ? { name: extras[reserve].name, size: extra }
    : undefined
  const kits: Kit[] =
    style === 2
      ? [
          {
            name: 'My cubes',
            cubes: owned.map((size, i) => ({ name: 'Cube ' + (i + 1), size })),
          },
        ]
      : catalog[style]
  const results = kits
    .map((kit) => ({ kit, layout: fit(dims, fixed, kit.cubes, margin) }))
    .sort(
      (a, b) =>
        (b.layout?.count ?? 0) - (a.layout?.count ?? 0) ||
        Number(a.layout?.tight) - Number(b.layout?.tight) ||
        (b.layout?.area ?? 0) - (a.layout?.area ?? 0),
    )
  const { kit, layout } = results[0]
  const error =
    !valid(dims) ||
    (fixed && !valid(extra)) ||
    (style === 2 && owned.some((s) => !valid(s)))
      ? 'Enter all dimensions above zero and up to 1,000 cm.'
      : fixed && extra.some((v, i) => v > dims[i])
        ? 'The reserved item exceeds the compartment. Check its orientation and depth.'
        : ''
  const volume = ([l, w, d]: Size) => (l * w * d) / 1e9
  const free = volume(dims) - (fixed ? volume(extra) : 0)
  const summary = !layout
    ? 'Check dimensions'
    : !layout.count
      ? 'No cubes fit'
      : layout.tight
        ? 'Tight fit'
        : layout.count < kit.cubes.length
          ? 'Partial fit'
          : margin
            ? 'Fits with clearance'
            : 'Fits as measured'
  const scale = Math.min(
    ...kits.flatMap((k) =>
      k.cubes.map(({ size: [l, w, d] }) =>
        Math.min(
          100 / (Math.max(l, w) + 0.52 * Math.min(l, w)),
          60 / (Math.max(l, w) * 0.32 + d),
        ),
      ),
    ),
  )
  const plan = layout ? (
    <>
      <p>
        {kit.name} · {summary}
      </p>
      <Diagram
        size={dims}
        placed={layout.placed}
        unused={layout.unused}
        unit={unit}
        scale={scale}
      />
    </>
  ) : (
    <p>{error}</p>
  )
  return (
    <div className="shell" data-scene={bags[bag].scene}>
      <div className="landscape" aria-hidden="true">
        <div
          className="pan"
          style={{
            transform: `translate(${[0, -3, 3, 1.5][reserve]}%, ${unit ? -2 : 0}%) scale(${1 + style * 0.05 + Number(flat) * 0.04})`,
          }}
        >
          {bags.map((b, i) => (
            <div
              key={b.scene}
              data-scene={b.scene}
              className={bag === i ? 'active' : ''}
            />
          ))}
        </div>
      </div>
      <SectionHeader section="Tools">
        <button onClick={() => show('How it works')}>How it works</button>
        <button onClick={reset}>
          <RotateCcw />
          Reset
        </button>
        <button onClick={() => show('Size guide')}>
          <Ruler />
          Size guide
        </button>
      </SectionHeader>
      <main className="section-content">
        <section>
          <h1>Packing Cube Planner</h1>
          <p>
            Which cubes fit in your bag? Measure one compartment
            <br /> and leave space for the things you travel with.
          </p>
          <div className="photo">
            {flat ? (
              <div className="drawing">{plan}</div>
            ) : (
              <>
                {bags.map((b, i) => (
                  <img
                    key={b.name}
                    src={b.illustration}
                    alt={i === bag ? b.name + ' illustration' : ''}
                    data-position={
                      i === bag ? 'center' : i < bag ? 'left' : 'right'
                    }
                  />
                ))}
                <span className="render-note">AI illustration only</span>
                {layout && (
                  <div className="tag">
                    <Box />
                    <div>
                      <strong>{free.toFixed(1)} L</strong>
                      <small>Available space</small>
                    </div>
                  </div>
                )}
              </>
            )}
            <button className="pill view" onClick={() => toggle(!flat)}>
              {flat ? (
                <>
                  <Scan />
                  Bag preview
                </>
              ) : (
                <>
                  <Layers />
                  Layout view
                </>
              )}
            </button>
          </div>
        </section>
        <aside aria-label="Planner settings">
          <article>
            <h2>Bag type</h2>
            <div className="options sliding" style={slider(bag, bags.length)}>
              {bags.map(({ name, icon: Icon }, i) => (
                <button
                  key={name}
                  aria-pressed={bag === i}
                  onClick={() => {
                    if (bag !== i) choose(i)
                  }}
                >
                  <Icon />
                  {name}
                </button>
              ))}
            </div>
          </article>
          <article>
            <div className="row">
              <h2>Interior dimensions</h2>
              <div className="units sliding" style={slider(unit, 2)}>
                {units.map((u, i) => (
                  <button
                    key={u}
                    aria-pressed={unit === i}
                    onClick={() => setUnit(i)}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
            <Measurements name="Bag" size={dims} unit={unit} update={setDims} />
            <small>Presets are examples. Measure inside your bag.</small>
          </article>
          <article>
            <h2>Reserve space for</h2>
            <div
              className="options sliding"
              style={slider(reserve, extras.length)}
            >
              {extras.map(({ name, icon: Icon, size }, i) => (
                <button
                  key={name}
                  aria-pressed={reserve === i}
                  onClick={() => {
                    setReserve(i)
                    setExtra(size)
                  }}
                >
                  <Icon />
                  {name}
                </button>
              ))}
            </div>
            {fixed && (
              <>
                <Measurements
                  name={fixed.name}
                  size={extra}
                  unit={unit}
                  update={setExtra}
                />
                <small>
                  Adjust this example to your item, placed in the top left.
                </small>
              </>
            )}
          </article>
          <article>
            <h2>Cube style</h2>
            <div className="radios sliding" style={slider(style, 3)}>
              {styles.map((s, i) => (
                <button
                  key={s}
                  aria-pressed={style === i}
                  onClick={() => setStyle(i)}
                >
                  {s}
                </button>
              ))}
            </div>
            {style === 1 && (
              <small>
                Uses published compressed sizes. Packed depth varies.
              </small>
            )}
            {style === 2 && (
              <>
                {owned.map((size, i) => (
                  <div key={i}>
                    <div className="row">
                      <small>Cube {i + 1}</small>
                      {owned.length > 1 && (
                        <button
                          aria-label={'Remove cube ' + (i + 1)}
                          onClick={() =>
                            setOwned(owned.filter((_, j) => i !== j))
                          }
                        >
                          <X />
                        </button>
                      )}
                    </div>
                    <Measurements
                      name={'Cube ' + (i + 1)}
                      size={size}
                      unit={unit}
                      update={(s) =>
                        setOwned(owned.map((old, j) => (j === i ? s : old)))
                      }
                    />
                  </div>
                ))}
                {owned.length < 3 && (
                  <button
                    className="add"
                    onClick={() => setOwned([...owned, sample])}
                  >
                    + Add cube
                  </button>
                )}
              </>
            )}
          </article>
          <article aria-live="polite">
            <div className="row">
              <span>{summary}</span>
              {layout && (
                <strong>
                  {layout.count} of {kit.cubes.length} cubes
                </strong>
              )}
            </div>
            {error && <small>{error}</small>}
            <label className="clearance">
              <input
                type="checkbox"
                checked={!!margin}
                onChange={(e) => setMargin(e.target.checked ? 100 : 0)}
              />
              Check for {unit ? '0.394 in' : '1 cm'} of clearance per dimension
            </label>
          </article>
          <button
            className="primary"
            data-ga-event="view_packing_plan"
            data-bag-type={bags[bag].name}
            disabled={!layout}
            onClick={() => show('Your packing plan')}
          >
            View packing plan <ArrowRight />
          </button>
        </aside>
      </main>
      <dialog
        ref={dialog}
        className={panel === 'Your packing plan' ? 'results' : ''}
        aria-labelledby="panel-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <article>
          <div className="row">
            <h2 id="panel-title">{panel}</h2>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {panel === 'Size guide' ? (
            <>
              <svg
                className="measure"
                viewBox="0 0 300 135"
                aria-label="Length along the base, width across the base and depth up the wall"
                role="img"
              >
                <path
                  d="M50 90h140l50-42H100Z M50 90V50l50-42h140v40M190 90V50h-140M190 50l50-42"
                  fill="var(--selected)"
                  stroke="var(--accent)"
                />
                <text x="96" y="112">
                  Length
                </text>
                <text x="215" y="90">
                  Width
                </text>
                <text x="2" y="75">
                  Depth
                </text>
              </svg>
              <p>
                Measure the narrowest clear rectangle in one compartment. Start
                above the handle rails and stop at the zipper. Measure shoes or
                other items as a single box, in the orientation you’ll pack
                them.
              </p>
            </>
          ) : panel === 'How it works' ? (
            <p>
              We rotate cubes in quarter turns and check their footprints and
              depth in one layer. The reserved item stays in its corner. We
              prefer more cubes, then clearance, then more covered area. A tight
              fit works only without the selected clearance. Measure filled
              cubes for the most reliable result.
            </p>
          ) : (
            <>
              <p>
                {bags[bag].name} ·{' '}
                {dims.map((d) => display(d, unit)).join(' × ')} {units[unit]} ·{' '}
                {styles[style]}
              </p>
              <small>
                Illustrations show size and placement. The bag is only an
                example.
              </small>
              <div className="product-grid">
                {results.map(
                  ({ kit: k, layout: r }) =>
                    r && (
                      <ProductCard
                        key={k.name}
                        name={k.name}
                        source={k.source}
                        status={r.count + ' of ' + k.cubes.length + ' fit'}
                        preview={
                          <Diagram
                            size={dims}
                            placed={r.placed}
                            unused={r.unused}
                            unit={unit}
                            scale={scale}
                          />
                        }
                      >
                        {r.tight && (
                          <small>
                            Tight fit · Needs the full measured space.
                          </small>
                        )}
                        {k.id && r.count === k.cubes.length && (
                          <div className="purchase">
                            <a
                              className="amazon-link"
                              data-ga-event="affiliate_click"
                              data-product-id={k.id}
                              data-bag-type={bags[bag].name}
                              href={searches[k.id]}
                              target="_blank"
                              rel="sponsored noopener"
                            >
                              Search on Amazon ↗
                            </a>
                            <small>As an Amazon Associate I earn from qualifying purchases.</small>
                          </div>
                        )}
                      </ProductCard>
                    ),
                )}
              </div>
              {style !== 2 && (
                <small>
                  Each cube uses the larger published measurement per axis after
                  unit conversion. Check filled depth before buying.
                </small>
              )}
              <p>
                One layer only. Soft fabric, corners and seams can change the
                fit.
              </p>
            </>
          )}
        </article>
      </dialog>
    </div>
  )
}
