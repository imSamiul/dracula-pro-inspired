# Dracula Pro Inspired

A sleek, deeper dark VS Code theme inspired by the Dracula Pro aesthetic, built on the MIT-licensed Dracula palette with **WCAG AA** verified contrast.

## Highlights

- **Deep Obsidian-Violet Surfaces**: `#22212C` editor background and `#1A1923` UI chrome (sidebar, activity bar, title bar, panel, terminal) for reduced eye strain.
- **WCAG AA Contrast**: Every editor syntax role—including muted comments (`#8C83BD`, `4.61:1`)—passes WCAG AA (`≥ 4.5:1`).
- **Complete Workbench Coverage**: Sticky scroll, command center, peek view, minimap, merge conflicts, bracket pair colorization, diff editor, terminal ANSI, and testing icons.
- **Semantic + TextMate Highlighting**: Tuned for JavaScript, TypeScript/React, Python, CSS/Tailwind, JSON, and Markdown.

## Palette

| Role | Hex | Contrast on `#22212C` |
| --- | --- | --- |
| Editor Background | `#22212C` | — |
| Chrome Background | `#1A1923` | — |
| Foreground | `#F8F8F2` | `14.90:1` |
| Comments (italic) | `#8C83BD` | `4.61:1` |
| Keywords (italic) | `#FF79C6` | `6.66:1` |
| Strings | `#F1FA8C` | `14.22:1` |
| Functions | `#50FA7B` | `11.58:1` |
| Classes / Types (italic) | `#8BE9FD` | `11.48:1` |
| Constants / Numbers | `#BD93F9` | `6.59:1` |
| Parameters (italic) | `#FFB86C` | `9.32:1` |

## Customize & Rebuild

1. Edit `palette` in `build.js`.
2. Rebuild and verify contrast:
   ```bash
   npm run check
   ```

## Install

```bash
npx @vscode/vsce package --allow-missing-repository
code --install-extension dracula-pro-inspired-0.0.3.vsix
```

Select **Dracula Pro Inspired** via `Ctrl+K Ctrl+T`.

## Terminal, Oh My Posh & PowerShell Extras

The `extras/` folder includes matching configs for:
- **Windows Terminal** (`extras/windows-terminal/dracula-pro-inspired.json`): `#1A1923` background, `#2A2938` ANSI black, and matching tab theme.
- **Oh My Posh** (`extras/oh-my-posh/`): `dracula-pro-inspired.omp.json` plus 41 rotating Dracula-recolored prompt themes.
- **PowerShell & PSReadLine** (`extras/powershell/`): shared `theme.ps1` + PowerShell profiles.
- **fzf & Obsidian** (`extras/fzf/fzf-opts.txt`, `extras/obsidian/dracula-pro-inspired.css`).

To install the Windows Terminal, Oh My Posh, PowerShell, and fzf configs on Windows:
```powershell
.\extras\install.ps1
```
