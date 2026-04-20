# FreeFeed Zen Writer

Fullscreen focused writing bookmarklet for [FreeFeed](https://freefeed.net). Inspired by iA Writer.

## Install

Drag the **Zen Writer** link from the [install page](https://agency-lab.glebkalinin.com/bookmarklets/freefeed-zen.html) to your bookmarks bar.

## Features

- iA Writer-style monospace typography
- Line numbers with wrap-aware alignment
- Focus mode (current line sharp, surrounding lines fade)
- Active line highlight
- Paper grain texture, breathing border animation
- Character counter at 85% capacity, word count
- Hard maxlength enforcement (paste trimming)
- Expand icon on hover over each textarea
- Welcome overlay with shortcuts (shown once)

## Shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Close (or dismiss welcome) |
| `Cmd+Enter` | Close + submit / Expand from FreeFeed |
| `Cmd+.` | Toggle focus mode |

## How it works

The bookmarklet injects a fullscreen overlay with a mirrored textarea. Edits sync back to the original FreeFeed textarea in real time. A hidden mirror div measures wrapped line heights for accurate gutter alignment.

## License

MIT
