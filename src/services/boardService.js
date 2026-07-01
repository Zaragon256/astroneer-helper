export function buildBlocksById(blocks) {
  return Object.fromEntries(blocks.map((block) => [block.id, block]))
}

export function addBlockToBoard(board, blockId, insertIndex = board.length) {
  const nextBoard = board.filter((id) => id !== blockId)
  const safeIndex = Math.min(insertIndex, nextBoard.length)
  nextBoard.splice(safeIndex, 0, blockId)
  return nextBoard
}

export function removeBlockFromBoard(board, blockId) {
  return board.filter((id) => id !== blockId)
}
