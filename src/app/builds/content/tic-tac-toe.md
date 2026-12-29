## Task

Write `createGame(root)` for two players on one screen. X begins.

## Rules

- A click on an empty cell sets the mark of the player whose turn it is, then the other player is next.
- The status line shows `X's turn` or `O's turn`, `X wins`, `O wins` or `Draw`.
- A cell that is taken can't be changed. After the game ends, no cell can.
- `New game` empties the board, and X begins again.

## Ask first

- **Against the computer?** No, two people. The computer is a follow-up.
- **Always 3 × 3?** Yes. A larger board is the usual second follow-up.

## HTML

```html
<div class="game">
  <p role="status"></p>
  <div class="board">
    <button type="button" aria-label="Cell 1"></button>
    <button type="button" aria-label="Cell 2"></button>
    <button type="button" aria-label="Cell 3"></button>
    <button type="button" aria-label="Cell 4"></button>
    <button type="button" aria-label="Cell 5"></button>
    <button type="button" aria-label="Cell 6"></button>
    <button type="button" aria-label="Cell 7"></button>
    <button type="button" aria-label="Cell 8"></button>
    <button type="button" aria-label="Cell 9"></button>
  </div>
  <button type="button" class="new">New game</button>
</div>
```

## CSS

```css
.game {
  display: inline-grid;
  gap: 0.6rem;
  justify-items: center;
}
.game p {
  margin: 0;
  font-weight: 600;
}
.board {
  display: grid;
  grid-template-columns: repeat(3, 3.75rem);
  gap: 4px;
}
.board button {
  height: 3.75rem;
  border: 0;
  border-radius: 6px;
  background: #eaeef2;
  font-size: 1.75rem;
  font-weight: 700;
}
.new {
  padding: 0.35rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: #fff;
}
```

## Hints

1. The state is one array with 9 places: `'X'`, `'O'` or `''`. Whose turn is it? Count the marks: an even number means X.
2. Write the eight lines as data: `[0, 1, 2]`, `[0, 3, 6]`, `[0, 4, 8]` … A line wins when its first cell isn't empty and all three are equal.
3. Check for a winner before you check for a draw. The ninth move can win.

## Starter

```js
function createGame(root) {
  const status = root.querySelector('[role="status"]');
  const cells = [...root.querySelectorAll('.board button')];
  const again = root.querySelector('.new');

  // Your code here
}

createGame(document.querySelector('.game'));
```

## Tests

```js
const fresh = (...moves) => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.game');
  createGame(root);
  const cells = [...root.querySelectorAll('.board button')];
  const play = (...list) => list.forEach((i) => cells[i].click());
  play(...moves);
  return {
    play,
    board: () => cells.map((cell) => cell.textContent.trim() || '.').join(''),
    status: () => root.querySelector('[role="status"]').textContent.trim(),
    again: () => root.querySelector('.new').click(),
  };
};
test('X begins, then they take turns', () => {
  const { play, board, status } = fresh();
  expect(status()).toBe("X's turn");
  play(4);
  expect(status()).toBe("O's turn");
  play(0);
  expect(board()).toBe('O...X....');
  expect(status()).toBe("X's turn");
});
test('a taken cell stays as it is', () => {
  const { board, status } = fresh(4, 4);
  expect(board()).toBe('....X....');
  expect(status()).toBe("O's turn");
});
test('finds all eight lines', () => {
  const lines = ['012', '345', '678', '036', '147', '258', '048', '246'];
  for (const line of lines) {
    const x = [...line].map(Number);
    const o = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !x.includes(i));
    expect([line, fresh(x[0], o[0], x[1], o[1], x[2]).status()]).toEqual([line, 'X wins']);
  }
});
test('O can win too, and then the game is over', () => {
  const { play, board, status } = fresh(0, 3, 1, 4, 8, 5);
  expect(status()).toBe('O wins');
  const end = board();
  play(2, 6, 7);
  expect(board()).toBe(end);
  expect(status()).toBe('O wins');
});
test('a full board without a line is a draw', () => {
  expect(fresh(0, 1, 2, 4, 3, 5, 7, 6, 8).status()).toBe('Draw');
});
test('the ninth move can win', () => {
  expect(fresh(0, 1, 2, 3, 4, 5, 7, 6, 8).status()).toBe('X wins');
});
test('a new game starts empty, with X', () => {
  const { play, board, status, again } = fresh(0, 3, 1);
  again();
  expect(board()).toBe('.........');
  expect(status()).toBe("X's turn");
  play(4);
  expect(board()).toBe('....X....');
});
```

## Solution

```js
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function findWinner(board) {
  const line = LINES.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
  );
  return line ? board[line[0]] : null;
}

function createGame(root) {
  const status = root.querySelector('[role="status"]');
  const cells = [...root.querySelectorAll('.board button')];
  const again = root.querySelector('.new');
  let board = Array(9).fill('');

  const player = () => (board.filter(Boolean).length % 2 ? 'O' : 'X');

  function draw() {
    const winner = findWinner(board);
    cells.forEach((cell, i) => (cell.textContent = board[i]));
    if (winner) status.textContent = `${winner} wins`;
    else if (board.every(Boolean)) status.textContent = 'Draw';
    else status.textContent = `${player()}'s turn`;
  }

  cells.forEach((cell, i) => {
    cell.addEventListener('click', () => {
      if (board[i] || findWinner(board)) return;
      board[i] = player();
      draw();
    });
  });
  again.addEventListener('click', () => {
    board = Array(9).fill('');
    draw();
  });
  draw();
}

createGame(document.querySelector('.game'));
```

## Why

The board is the whole state. Whose turn it is, who has won and whether it is a draw can all be worked out from it, so they aren't saved: what you don't save can't be wrong. `findWinner` knows nothing about the page, so it is easy to test and to reuse.

## Remember

**Save the least, work out the rest.** One array of nine; the player, the winner and the draw come from it.

## Mistakes

- Checking for a draw first. A win with the last cell is then called a draw.
- `board[a] === board[b] && board[b] === board[c]` without checking that the cell is filled. Three empty cells are "equal" too.
- Saving `currentPlayer`, `gameOver` and `moves` as well, and forgetting one of them in "New game".

## Follow-ups

### How do you add an undo button?

Save the moves instead of the board: `[4, 0, 8]`. The board comes from the moves, and undo is `moves.pop()`.

### How would it work for an n × n board?

Build the lines with loops: n rows, n columns, 2 diagonals. Or check only the row, the column and the diagonals of the last move, which is O(n) per move.

### How does the computer play?

Minimax: try every move, let the other side answer in its best way, and take the move with the best end. 3 × 3 is small enough to try everything.
