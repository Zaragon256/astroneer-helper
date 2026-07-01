import { useEffect, useMemo, useState } from 'react'
import { Board } from './components/Board'
import { Sidebar } from './components/Sidebar'
import { boardColumns, initialBoard, paletteBlocks } from './data/blocks'
import { addBlockToBoard, buildBlocksById, removeBlockFromBoard } from './services/boardService'
import './App.css'

function App() {
  const [board, setBoard] = useState(initialBoard)
  const [dragged, setDragged] = useState(null)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [theme, setTheme] = useState('light')

  const blocksById = useMemo(() => buildBlocksById(paletteBlocks), [])
  const activeBlockIds = useMemo(() => new Set(board), [board])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function addBlock(blockId, insertIndex) {
    setBoard((currentBoard) => addBlockToBoard(currentBoard, blockId, insertIndex))
  }

  function removeBlock(blockId) {
    setBoard((currentBoard) => removeBlockFromBoard(currentBoard, blockId))
  }

  function startDragging(event, blockId) {
    event.dataTransfer.setData('text/plain', blockId)
    setDragged(blockId)
  }

  function stopDragging() {
    setDragged(null)
  }

  return (
    <main className={`app-shell ${isSidebarCollapsed ? 'is-sidebar-collapsed' : ''}`} data-theme={theme}>
      <Sidebar
        activeBlockIds={activeBlockIds}
        blocks={paletteBlocks}
        onAddBlock={addBlock}
        onClearBoard={() => setBoard([])}
        onCollapse={() => setIsSidebarCollapsed(true)}
        onDragEnd={stopDragging}
        onDragStart={startDragging}
        onResetBoard={() => setBoard(initialBoard)}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
        theme={theme}
      />

      {isSidebarCollapsed && (
        <button
          className="expand-sidebar-button"
          type="button"
          aria-label="Open sidebar"
          onClick={() => setIsSidebarCollapsed(false)}
        >
          Blocks
        </button>
      )}

      <Board
        blocksById={blocksById}
        board={board}
        columns={boardColumns}
        dragged={dragged}
        onAddBlock={addBlock}
        onDragEnd={stopDragging}
        onDragStart={startDragging}
        onRemoveBlock={removeBlock}
      />
    </main>
  )
}

export default App
