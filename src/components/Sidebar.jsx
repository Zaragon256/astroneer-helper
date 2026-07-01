import { useMemo, useState } from 'react'

export function Sidebar({
  activeBlockIds,
  blocks,
  onAddBlock,
  onClearBoard,
  onCollapse,
  onDragEnd,
  onDragStart,
  onResetBoard,
  onToggleTheme,
  theme,
}) {
  const [query, setQuery] = useState('')
  const visibleBlocks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return blocks.filter((block) => {
      if (activeBlockIds.has(block.id)) return false
      if (!normalizedQuery) return true

      const searchableText = [block.title, formatTags(block.tag)].join(' ').toLowerCase()
      return searchableText.includes(normalizedQuery)
    })
  }, [activeBlockIds, blocks, query])

  return (
    <aside className="side-panel" aria-label="Information blocks">
      <div className="panel-topbar">
        <div className="panel-heading">
          <p>Astroneer Helper</p>
          <h1>Play Board</h1>
        </div>
        <button className="collapse-button" type="button" aria-label="Collapse sidebar" onClick={onCollapse}>
          &lt;
        </button>
      </div>

      <div className="toolbar-actions">
        <button type="button" onClick={onResetBoard}>
          Reset
        </button>
        <button type="button" onClick={onClearBoard}>
          Clear
        </button>
        <button type="button" onClick={onToggleTheme}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>

      <label className="palette-search">
        <span className="sr-only">Search blocks</span>
        <input
          type="search"
          value={query}
          placeholder="Search blocks"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="palette-list">
        {visibleBlocks.map((block) => (
          <button
            className="palette-card"
            draggable
            data-tone={block.tone}
            key={block.id}
            title="Drag or click to add"
            type="button"
            onClick={() => onAddBlock(block.id)}
            onDragStart={(event) => onDragStart(event, block.id)}
            onDragEnd={onDragEnd}
          >
            <span className="palette-meta">
              <span>{formatTags(block.tag)}</span>
              <em>
                {block.size.columns} x {block.size.rows}
              </em>
            </span>
            <strong>{block.title}</strong>
          </button>
        ))}
      </div>
    </aside>
  )
}

function formatTags(tags) {
  return Array.isArray(tags) ? tags.join(' / ') : tags
}
