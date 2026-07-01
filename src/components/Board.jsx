import { InfoBlock } from './InfoBlock'

export function Board({ blocksById, board, columns, dragged, onAddBlock, onDragEnd, onDragStart, onRemoveBlock }) {
  return (
    <section className="workspace" aria-label="Custom information board">
      {board.length === 0 && (
        <header className="board-toolbar">
          <div>
            <p>Live layout</p>
            <h2>Drag blocks into the bento grid</h2>
          </div>
        </header>
      )}

      <div
        className={`board-grid ${dragged ? 'is-target' : ''}`}
        style={{ '--columns': columns }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          const droppedBlockId = event.dataTransfer.getData('text/plain')
          if (droppedBlockId) onAddBlock(droppedBlockId)
          onDragEnd()
        }}
      >
        {board.map((blockId, index) => (
          <InfoBlock
            block={blocksById[blockId]}
            key={blockId}
            onDragStart={(event) => onDragStart(event, blockId)}
            onDropBefore={(event) => {
              event.preventDefault()
              event.stopPropagation()
              const droppedBlockId = event.dataTransfer.getData('text/plain')
              if (droppedBlockId) onAddBlock(droppedBlockId, index)
              onDragEnd()
            }}
            onRemove={() => onRemoveBlock(blockId)}
          />
        ))}

        {board.length === 0 && <div className="empty-board">Drop any information block here</div>}
      </div>
    </section>
  )
}
