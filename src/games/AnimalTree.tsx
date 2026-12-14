import { useMemo, useState } from 'react'
import type { GameProps } from './registry'
import { ANIMALS, QUESTIONS, averageDepth, buildTree, splitAt, splits, unsplitAt, type Tree } from '../lib/ml/tree'
import { plural } from '../lib/lt'

const qText = (id?: string) => QUESTIONS.find((q) => q.id === id)?.text ?? ''
const AI_TREE = buildTree(ANIMALS, QUESTIONS)
const aiAvg = (() => {
  const d = averageDepth(AI_TREE)
  return d.total / d.count
})()
const fmt = (n: number) => n.toLocaleString('lt-LT', { maximumFractionDigits: 1 })

function RobisGuesses({ mission }: GameProps) {
  const [path, setPath] = useState<boolean[]>([])
  const [result, setResult] = useState<'won' | 'lost' | null>(null)
  let node: Tree = AI_TREE
  for (const p of path) node = p ? node.yes! : node.no!
  const leaf = !node.question
  const reset = () => {
    setPath([])
    setResult(null)
  }

  return (
    <div className="two-col">
      <div className="panel">
        <h3>Sugalvok vieną gyvūną iš šių</h3>
        <div className="chips">
          {ANIMALS.map((a) => (
            <span key={a.id} className={`chip${node.animals.includes(a) ? '' : ' chip-out'}`}>
              {a.name}
            </span>
          ))}
        </div>
        <p className="hint">Pilki gyvūnai jau atmesti. Kiekvienas atsakymas padalija likusius į dvi grupes.</p>
      </div>
      <div className="panel">
        <p className="hint">Robio klausimas Nr. {path.length + 1}</p>
        {result === null && !leaf && (
          <>
            <p className="say">{qText(node.question)}</p>
            <div className="row">
              <button className="btn btn-go" onClick={() => setPath([...path, true])}>Taip</button>
              <button className="btn" onClick={() => setPath([...path, false])}>Ne</button>
            </div>
          </>
        )}
        {result === null && leaf && (
          <>
            <p className="say">Ar tai {node.animals[0]?.name.toLowerCase()}?</p>
            <div className="row">
              <button
                className="btn btn-go"
                onClick={() => {
                  setResult('won')
                  mission('play')
                }}
              >
                Taip!
              </button>
              <button className="btn" onClick={() => setResult('lost')}>Ne</button>
            </div>
          </>
        )}
        {result === 'won' && <p className="say">Atspėjau per {plural(path.length, ['klausimą', 'klausimus', 'klausimų'])}!</p>}
        {result === 'lost' && <p className="say">Neatspėjau. Gal į kurį klausimą atsakei kitaip, nei parašyta mano lentelėje?</p>}
        {(result || path.length > 0) && (
          <button className="btn btn-ghost" onClick={reset} style={{ marginTop: 10 }}>
            Žaisti dar kartą
          </button>
        )}
        <p className="hint" style={{ marginTop: 12 }}>
          Robis klausimų nesugalvoja atsitiktinai. Jis visada renkasi tą, kuris likusius gyvūnus padalija kuo lygiau per pusę.
        </p>
      </div>
    </div>
  )
}

function Node({ t, path, onSplit, onUnsplit }: { t: Tree; path: boolean[]; onSplit: (p: boolean[], q: string) => void; onUnsplit: (p: boolean[]) => void }) {
  if (t.question && t.yes && t.no) {
    return (
      <div className="node">
        <div className="node-q">
          <b>{qText(t.question)}</b>
          <button className="btn btn-ghost btn-small" onClick={() => onUnsplit(path)} aria-label={`Ištrinti klausimą: ${qText(t.question)}`}>
            Ištrinti
          </button>
        </div>
        <div className="branches">
          <div className="branch branch-yes">
            <span className="branch-label">Taip</span>
            <Node t={t.yes} path={[...path, true]} onSplit={onSplit} onUnsplit={onUnsplit} />
          </div>
          <div className="branch branch-no">
            <span className="branch-label">Ne</span>
            <Node t={t.no} path={[...path, false]} onSplit={onSplit} onUnsplit={onUnsplit} />
          </div>
        </div>
      </div>
    )
  }
  const options = QUESTIONS.filter((q) => splits(t.animals, q.id))
  return (
    <div className={`leaf${t.animals.length === 1 ? ' leaf-done' : ''}`}>
      <div className="chips">
        {t.animals.map((a) => (
          <span key={a.id} className="chip">
            {a.name}
          </span>
        ))}
      </div>
      {t.animals.length > 1 && (
        <select className="ask" value="" onChange={(e) => onSplit(path, e.target.value)} aria-label="Pasirink klausimą šiai grupei">
          <option value="">Užduok klausimą…</option>
          {options.map((q) => (
            <option key={q.id} value={q.id}>
              {q.text}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}

function BuildTree({ mission }: GameProps) {
  const [tree, setTree] = useState<Tree>({ animals: ANIMALS })
  const d = useMemo(() => averageDepth(tree), [tree])
  const avg = d.total / d.count

  const update = (t: Tree) => {
    setTree(t)
    const n = averageDepth(t)
    if (n.complete) {
      mission('build')
      if (n.total / n.count <= aiAvg + 1e-9) mission('beat')
    }
  }

  return (
    <div>
      <div className="panel">
        <div className="stat-row">
          <div className="stat">
            <b>{d.complete ? fmt(avg) : '…'}</b>
            <span>tavo medžiui vidutiniškai reikia klausimų</span>
          </div>
          <div className="stat">
            <b>{fmt(aiAvg)}</b>
            <span>Robio medžiui reikia klausimų</span>
          </div>
        </div>
        <p className="hint">
          {d.complete
            ? avg <= aiAvg + 1e-9
              ? 'Puiku! Tavo medis toks pat geras kaip Robio.'
              : 'Medis baigtas! Pabandyk perdaryti, kad reikėtų mažiau klausimų.'
            : 'Užduok klausimus tol, kol kiekvienoje grupėje liks po vieną gyvūną.'}
        </p>
        <button className="btn btn-ghost" onClick={() => setTree({ animals: ANIMALS })} disabled={!tree.question}>
          Pradėti iš naujo
        </button>
      </div>
      <div className="tree-wrap">
        <Node t={tree} path={[]} onSplit={(p, q) => q && update(splitAt(tree, p, q))} onUnsplit={(p) => update(unsplitAt(tree, p))} />
      </div>
    </div>
  )
}

export default function AnimalTree({ mission }: GameProps) {
  const [mode, setMode] = useState<'play' | 'build'>('play')
  return (
    <div>
      <div className="row tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'play'} className={`btn${mode === 'play' ? ' on' : ''}`} onClick={() => setMode('play')}>
          Robis spėja
        </button>
        <button role="tab" aria-selected={mode === 'build'} className={`btn${mode === 'build' ? ' on' : ''}`} onClick={() => setMode('build')}>
          Kurk savo medį
        </button>
      </div>
      {mode === 'play' ? <RobisGuesses mission={mission} /> : <BuildTree mission={mission} />}
    </div>
  )
}
