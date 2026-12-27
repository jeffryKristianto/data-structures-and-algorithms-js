// Backtracking: solveMaze pseudocode from book page 69, run on Figure 5-2.
//
// The maze is a grid of 5 rows x 10 columns. A cell is { row, col }.
// Walls are stored as the grid lines of the drawing:
//   horizontal[r] = columns that have a wall on grid line r (r = 0..5).
//                   Line r is the top edge of row r (and the bottom edge of row r-1).
//   vertical[r]   = grid lines c (c = 0..10) that have a wall in row r.
//                   Line c is the left edge of column c (and the right edge of column c-1).
// Entrance: top of cell (0, 0). Exit: bottom of cell (4, 9).

const ROWS = 5;
const COLS = 10;

const horizontal = [
    [    1, 2, 3, 4, 5, 6, 7, 8, 9, ],  // line 0: top wall, open above column 0 (entrance)
    [    1,       4,       7, 8,    ],  // line 1
    [    1, 2, 3,    5,          9, ],  // line 2
    [ 0,       3,       6, 7,       ],  // line 3
    [    1, 2,       5, 6,    8, 9, ],  // line 4
    [ 0, 1, 2, 3, 4, 5, 6, 7, 8,    ],  // line 5: bottom wall, open below column 9 (exit)
];

const vertical = [
    [ 0,          3,          6,              10, ],  // row 0
    [ 0,  1,      3,      5,      7,  8,      10, ],  // row 1
    [ 0,      2,      4,      6,      8,  9,  10, ],  // row 2
    [ 0,          3,      5,      7,          10, ],  // row 3
    [ 0,              4,      6,              10, ],  // row 4
];

const key = ({ row, col }) => `${row},${col}`;

const createMaze = () => ({
    rows: ROWS,
    cols: COLS,
    horizontal: horizontal.map((cols) => new Set(cols)),
    vertical: vertical.map((lines) => new Set(lines)),
    visited: new Set(),
});

// Cells next to `cell` that are inside the grid and not separated from it by a wall.
const adjacentCells = ({ row, col }, maze) => {
    const cells = [];
    if (col + 1 < maze.cols && !maze.vertical[row].has(col + 1)) cells.push({ row, col: col + 1 }); // right
    if (row + 1 < maze.rows && !maze.horizontal[row + 1].has(col)) cells.push({ row: row + 1, col }); // down
    if (col > 0 && !maze.vertical[row].has(col)) cells.push({ row, col: col - 1 });                  // left
    if (row > 0 && !maze.horizontal[row].has(col)) cells.push({ row: row - 1, col });                // up
    return cells;
};

// The pseudocode from page 69, with the numbered steps marked.
const solveMaze = (fromCell, toCell, maze, path = []) => {                  // 1
    if (fromCell.row === toCell.row && fromCell.col === toCell.col) {       // 2
        return [...path, fromCell]; // success! (include the goal cell itself)
    }
    maze.visited.add(key(fromCell));                                        // 3
    for (const nextCell of adjacentCells(fromCell, maze)) {                 // 4
        if (maze.visited.has(key(nextCell))) continue; // don't go back to a marked cell
        const updatedPath = solveMaze(nextCell, toCell, maze, [...path, fromCell]); // 5
        if (updatedPath !== null) {
            return updatedPath;
        }
    }
    // All adjacent cells were tried, and failed...
    return null; // failure                                                  // 6
};

// Draw the maze. `#` = on the final path, `.` = visited but backtracked.
const draw = (maze, path) => {
    const onPath = new Set(path.map(key));
    const lines = [];
    for (let r = 0; r <= maze.rows; r++) {
        let line = "";
        for (let c = 0; c < maze.cols; c++) {
            line += "+" + (maze.horizontal[r].has(c) ? "---" : "   ");
        }
        lines.push(line + "+");
        if (r === maze.rows) break;
        line = "";
        for (let c = 0; c < maze.cols; c++) {
            const cell = { row: r, col: c };
            const mark = onPath.has(key(cell)) ? "#" : maze.visited.has(key(cell)) ? "." : " ";
            line += (maze.vertical[r].has(c) ? "|" : " ") + ` ${mark} `;
        }
        lines.push(line + (maze.vertical[r].has(maze.cols) ? "|" : " "));
    }
    return lines.join("\n");
};

const maze = createMaze();
const start = { row: 0, col: 0 };
const goal = { row: 4, col: 9 };

const path = solveMaze(start, goal, maze);

if (path === null) {
    console.log("No path found");
} else {
    console.log(`Path found: ${path.length} cells`);
    console.log(path.map(({ row, col }) => `(${row},${col})`).join(" -> "));
    console.log(`Cells visited (including dead ends): ${maze.visited.size}\n`);
    console.log(draw(maze, path));
}
