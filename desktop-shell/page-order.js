'use strict';

function reorderAccountPageRows(rows, envName, accountName, orderedPageNames) {
  const rank = new Map();
  for (const pageName of orderedPageNames || []) {
    const name = String(pageName || '').trim();
    if (name && !rank.has(name)) rank.set(name, rank.size);
  }

  const targetIndexes = [];
  const targetRows = [];
  rows.forEach((row, index) => {
    if (row.env !== envName || row.account !== accountName) return;
    targetIndexes.push(index);
    targetRows.push({ row, originalIndex: targetRows.length });
  });

  targetRows.sort((left, right) => {
    const leftRank = rank.has(left.row.page) ? rank.get(left.row.page) : Number.MAX_SAFE_INTEGER;
    const rightRank = rank.has(right.row.page) ? rank.get(right.row.page) : Number.MAX_SAFE_INTEGER;
    return leftRank - rightRank || left.originalIndex - right.originalIndex;
  });

  const nextRows = [...rows];
  targetIndexes.forEach((rowIndex, index) => {
    nextRows[rowIndex] = targetRows[index].row;
  });
  return nextRows;
}

module.exports = { reorderAccountPageRows };
