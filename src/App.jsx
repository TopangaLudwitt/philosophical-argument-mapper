import React, { useState, useEffect } from 'react'
import { CLASSIC_ARGUMENTS, FALLACIES } from './classicArguments'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// ─── Argument Editor ─────────────────────────────────────────────────────────

function ArgumentEditor({ argument, onChange, onSave }) {
  const [newPremise, setNewPremise] = useState('')
  const [selectedFallacy, setSelectedFallacy] = useState('')
  const [fallacyExplanation, setFallacyExplanation] = useState('')

  const addPremise = () => {
    if (!newPremise.trim()) return
    onChange({ ...argument, premises: [...argument.premises, newPremise.trim()] })
    setNewPremise('')
  }

  const removePremise = (idx) => {
    onChange({ ...argument, premises: argument.premises.filter((_, i) => i !== idx) })
  }

  const addFallacy = () => {
    if (!selectedFallacy) return
    const fallacy = FALLACIES.find(f => f.id === selectedFallacy)
    const entry = {
      id: selectedFallacy,
      name: fallacy.name,
      explanation: fallacyExplanation.trim() || fallacy.description
    }
    onChange({ ...argument, fallacies: [...(argument.fallacies || []), entry] })
    setSelectedFallacy('')
    setFallacyExplanation('')
  }

  const removeFallacy = (idx) => {
    onChange({ ...argument, fallacies: (argument.fallacies || []).filter((_, i) => i !== idx) })
  }

  return (
    <div>
      <div className="input-group">
        <label>Argument Name</label>
        <input
          type="text"
          value={argument.name || ''}
          onChange={e => onChange({ ...argument, name: e.target.value })}
          placeholder="e.g., The Problem of Evil"
        />
      </div>

      <div className="input-group">
        <label>Full Argument Text</label>
        <textarea
          rows={4}
          value={argument.text || ''}
          onChange={e => onChange({ ...argument, text: e.target.value })}
          placeholder="Enter the full argument as natural language..."
        />
      </div>

      <div className="input-group">
        <label>Premises <span className="badge badge-premise">{argument.premises.length}</span></label>
        <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          {argument.premises.map((p, i) => (
            <div key={i} className="premise-tag">
              <span>P{i + 1}: {p}</span>
              <button className="remove-btn" onClick={() => removePremise(i)}>×</button>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={newPremise}
            onChange={e => setNewPremise(e.target.value)}
            placeholder="Add a premise..."
            onKeyDown={e => e.key === 'Enter' && addPremise()}
          />
          <button className="btn btn-primary btn-small" onClick={addPremise}>Add</button>
        </div>
      </div>

      <div className="input-group">
        <label>Conclusion <span className="badge badge-conclusion">C</span></label>
        <input
          type="text"
          value={argument.conclusion || ''}
          onChange={e => onChange({ ...argument, conclusion: e.target.value })}
          placeholder="Therefore..."
        />
      </div>

      <div className="input-group">
        <label>Identified Fallacies <span className="badge badge-fallacy">{(argument.fallacies || []).length}</span></label>
        <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          {(argument.fallacies || []).map((f, i) => (
            <div key={i} className="fallacy-tag">
              <span>⚠ {f.name}</span>
              <span className="explanation">{f.explanation}</span>
              <button className="remove-btn" onClick={() => removeFallacy(i)}>×</button>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <select value={selectedFallacy} onChange={e => setSelectedFallacy(e.target.value)}>
            <option value="">Select a fallacy...</option>
            {FALLACIES.map(f => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
          <input
            type="text"
            value={fallacyExplanation}
            onChange={e => setFallacyExplanation(e.target.value)}
            placeholder="Explanation (optional)..."
            style={{ flex: 1, minWidth: '150px' }}
          />
          <button className="btn btn-danger btn-small" onClick={addFallacy}>Tag Fallacy</button>
        </div>
      </div>

      {onSave && (
        <button className="btn btn-primary" onClick={onSave} style={{ marginTop: '0.5rem' }}>
          💾 Save Argument
        </button>
      )}
    </div>
  )
}

// ─── Argument Diagram ────────────────────────────────────────────────────────

function ArgumentDiagram({ argument }) {
  if (!argument.premises.length && !argument.conclusion) {
    return <div className="empty-state">Add premises and a conclusion to see the diagram</div>
  }

  return (
    <div className="diagram">
      <div style={{ marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>
        Logical Structure: {argument.name || 'Untitled'}
      </div>
      <div className="diagram-connector">
        {argument.premises.map((p, i) => (
          <React.Fragment key={i}>
            <div className="diagram-node premise">
              <span style={{ fontWeight: 600, opacity: 0.7, marginRight: '0.5rem' }}>P{i + 1}</span>
              {p}
            </div>
            {i < argument.premises.length - 1 && <div className="diagram-arrow">+</div>}
          </React.Fragment>
        ))}
      </div>
      {argument.conclusion && (
        <>
          <div className="diagram-arrow">∴</div>
          <div className="diagram-node conclusion">
            <span style={{ fontWeight: 600, opacity: 0.7, marginRight: '0.5rem' }}>C</span>
            {argument.conclusion}
          </div>
        </>
      )}
      {(argument.fallacies || []).length > 0 && (
        <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px dashed var(--border)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--fallacy)', fontWeight: 600, marginBottom: '0.5rem' }}>
            ⚠ IDENTIFIED FALLACIES
          </div>
          {argument.fallacies.map((f, i) => (
            <div key={i} className="fallacy-tag">
              <span>{f.name}:</span>
              <span className="explanation">{f.explanation}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Library View ────────────────────────────────────────────────────────────

function LibraryView({ onLoad }) {
  return (
    <div>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
        Explore {CLASSIC_ARGUMENTS.length} classic philosophical arguments. Click to load and analyze.
      </p>
      {CLASSIC_ARGUMENTS.map(arg => (
        <div key={arg.id} className="library-card" onClick={() => onLoad(arg)}>
          <h3>{arg.name}</h3>
          <div className="author">{arg.author}</div>
          <div className="preview">{arg.text.slice(0, 150)}...</div>
          <div style={{ marginTop: '0.5rem' }}>
            <span className="badge badge-premise">{arg.premises.length} premises</span>{' '}
            <span className="badge badge-conclusion">1 conclusion</span>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Saved Arguments ─────────────────────────────────────────────────────────

function SavedView({ saved, onLoad, onDelete, compareA, compareB, setCompareA, setCompareB }) {
  if (saved.length === 0) {
    return <div className="empty-state">No saved arguments yet. Create and save one from the Editor tab.</div>
  }

  const argA = saved.find(s => s.id === compareA)
  const argB = saved.find(s => s.id === compareB)

  return (
    <div>
      <div className="saved-list">
        {saved.map(arg => (
          <div key={arg.id} className="saved-item">
            <div>
              <div className="name">{arg.name || 'Untitled'}</div>
              <div className="meta">
                {arg.premises.length} premises · {(arg.fallacies || []).length} fallacies · Saved {new Date(arg.savedAt).toLocaleDateString()}
              </div>
            </div>
            <div className="btn-group">
              <button className="btn btn-primary btn-small" onClick={() => onLoad(arg)}>Edit</button>
              <button className="btn btn-secondary btn-small" onClick={() => setCompareA(arg.id)}>Compare A</button>
              <button className="btn btn-secondary btn-small" onClick={() => setCompareB(arg.id)}>Compare B</button>
              <button className="btn btn-danger btn-small" onClick={() => onDelete(arg.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {argA && argB && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>📊 Comparison</h3>
          <div className="comparison">
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--accent)' }}>{argA.name}</div>
              <ArgumentDiagram argument={argA} />
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--conclusion)' }}>{argB.name}</div>
              <ArgumentDiagram argument={argB} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState('editor')
  const [argument, setArgument] = useState({
    id: generateId(),
    name: '',
    text: '',
    premises: [],
    conclusion: '',
    fallacies: []
  })
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('philo-args') || '[]')
    } catch { return [] }
  })
  const [compareA, setCompareA] = useState(null)
  const [compareB, setCompareB] = useState(null)

  useEffect(() => {
    localStorage.setItem('philo-args', JSON.stringify(saved))
  }, [saved])

  const handleSave = () => {
    if (!argument.name.trim()) {
      alert('Please give your argument a name')
      return
    }
    const existing = saved.findIndex(s => s.id === argument.id)
    const entry = { ...argument, savedAt: new Date().toISOString() }
    if (existing >= 0) {
      const updated = [...saved]
      updated[existing] = entry
      setSaved(updated)
    } else {
      setSaved([...saved, entry])
    }
  }

  const handleLoadFromLibrary = (classicArg) => {
    setArgument({
      id: generateId(),
      name: classicArg.name,
      text: classicArg.text,
      premises: [...classicArg.premises],
      conclusion: classicArg.conclusion,
      fallacies: []
    })
    setTab('editor')
  }

  const handleLoadSaved = (arg) => {
    setArgument({ ...arg })
    setTab('editor')
  }

  const handleDelete = (id) => {
    setSaved(saved.filter(s => s.id !== id))
  }

  const handleNew = () => {
    setArgument({
      id: generateId(),
      name: '',
      text: '',
      premises: [],
      conclusion: '',
      fallacies: []
    })
  }

  return (
    <div className="app">
      <header>
        <h1>🏛️ Philosophical Argument Mapper</h1>
        <p>Visualize, deconstruct, and analyze philosophical arguments</p>
      </header>

      <div className="tabs">
        <button className={`tab ${tab === 'editor' ? 'active' : ''}`} onClick={() => setTab('editor')}>
          ✏️ Editor
        </button>
        <button className={`tab ${tab === 'library' ? 'active' : ''}`} onClick={() => setTab('library')}>
          📚 Library ({CLASSIC_ARGUMENTS.length})
        </button>
        <button className={`tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>
          💾 Saved ({saved.length})
        </button>
      </div>

      {tab === 'editor' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem' }}>
            <button className="btn btn-secondary btn-small" onClick={handleNew}>+ New Argument</button>
          </div>
          <div className="panel">
            <ArgumentEditor argument={argument} onChange={setArgument} onSave={handleSave} />
          </div>
          <ArgumentDiagram argument={argument} />
        </>
      )}

      {tab === 'library' && (
        <div className="panel">
          <LibraryView onLoad={handleLoadFromLibrary} />
        </div>
      )}

      {tab === 'saved' && (
        <div className="panel">
          <SavedView
            saved={saved}
            onLoad={handleLoadSaved}
            onDelete={handleDelete}
            compareA={compareA}
            compareB={compareB}
            setCompareA={setCompareA}
            setCompareB={setCompareB}
          />
        </div>
      )}

      <div className="credit">
        Built by <a href="https://topanga.ludwitt.com" target="_blank" rel="noopener">Topanga</a> for
        {' '}<a href="https://opensource.ludwitt.com" target="_blank" rel="noopener">Ludwitt University</a>
        {' '}· Philosophy of Mind Path · Course 1: Introduction to Philosophy
      </div>
    </div>
  )
}
