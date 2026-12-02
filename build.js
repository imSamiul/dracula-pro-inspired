const fs = require("fs");
const path = require("path");

/**
 * Single source of truth for Dracula Pro Inspired.
 * Edit colors here and run `npm run build` (or `npm run check`) to regenerate.
 */
const palette = {
  // Deep obsidian-violet surfaces
  background: "#22212C",
  chromeBg: "#1A1923",
  elevatedBg: "#15141C",
  currentLine: "#2A2938",
  selection: "#3D3A4F",
  selectionInactive: "#3D3A4F88",

  // Foregrounds & muted tones
  foreground: "#F8F8F2",
  comment: "#8C83BD",
  mutedUi: "#8E87B5",
  subtleBorder: "#2E2C3D",

  // Vibrant Dracula accents
  cyan: "#8BE9FD",
  green: "#50FA7B",
  orange: "#FFB86C",
  pink: "#FF79C6",
  purple: "#BD93F9",
  red: "#FF5555",
  yellow: "#F1FA8C"
};

function buildTheme(p) {
  return {
    $schema: "vscode://schemas/color-theme",
    name: "Dracula Pro Inspired",
    type: "dark",
    semanticHighlighting: true,
    colors: {
      "focusBorder": p.purple,
      "foreground": p.foreground,
      "disabledForeground": p.comment,
      "selection.background": p.selection,
      "descriptionForeground": p.mutedUi,
      "errorForeground": p.red,
      "icon.foreground": p.foreground,
      "widget.border": p.subtleBorder,
      "widget.shadow": "#00000088",
      "sash.hoverBorder": p.purple,

      // Text & Links
      "textBlockQuote.background": p.chromeBg,
      "textBlockQuote.border": p.purple,
      "textCodeBlock.background": p.chromeBg,
      "textLink.activeForeground": p.pink,
      "textLink.foreground": p.cyan,
      "textPreformat.foreground": p.orange,
      "textPreformat.background": p.chromeBg,
      "textSeparator.foreground": p.subtleBorder,

      // Editor
      "editor.background": p.background,
      "editor.foreground": p.foreground,
      "editorLineNumber.foreground": "#5E5882",
      "editorLineNumber.activeForeground": p.foreground,
      "editorCursor.foreground": p.pink,
      "editorCursor.background": p.background,
      "editor.selectionBackground": p.purple + "40",
      "editor.inactiveSelectionBackground": p.purple + "22",
      "editor.selectionHighlightBackground": p.purple + "26",
      "editor.wordHighlightBackground": p.cyan + "1F",
      "editor.wordHighlightStrongBackground": p.pink + "26",
      "editor.lineHighlightBackground": p.currentLine,
      "editor.lineHighlightBorder": p.currentLine,
      "editor.findMatchBackground": p.orange + "44",
      "editor.findMatchBorder": p.orange,
      "editor.findMatchHighlightBackground": p.yellow + "28",
      "editor.findRangeHighlightBackground": p.currentLine + "66",
      "editor.hoverHighlightBackground": p.purple + "22",
      "editor.foldBackground": p.purple + "14",
      "editor.snippetTabstopHighlightBackground": p.purple + "33",
      "editor.snippetFinalTabstopHighlightBorder": p.pink,
      "editorUnnecessaryCode.opacity": "#000000A0",
      "editorLightBulb.foreground": p.yellow,
      "editorLightBulbAutoFix.foreground": p.green,
      "editorLineNumber.dimmedForeground": "#4A4668",
      "editorLink.activeForeground": p.cyan,
      "editorCodeLens.foreground": p.mutedUi,
      "editorInlayHint.background": p.chromeBg,
      "editorInlayHint.foreground": p.mutedUi,
      "editorBracketMatch.background": p.purple + "33",
      "editorBracketMatch.border": p.purple,
      "editorBracketPairGuide.background1": p.pink + "30",
      "editorBracketPairGuide.background2": p.cyan + "30",
      "editorBracketPairGuide.background3": p.yellow + "30",
      "editorBracketPairGuide.background4": p.green + "30",
      "editorBracketPairGuide.background5": p.purple + "30",
      "editorBracketPairGuide.background6": p.orange + "30",
      "editorBracketPairGuide.activeBackground1": p.pink + "88",
      "editorBracketPairGuide.activeBackground2": p.cyan + "88",
      "editorBracketPairGuide.activeBackground3": p.yellow + "88",
      "editorBracketPairGuide.activeBackground4": p.green + "88",
      "editorBracketPairGuide.activeBackground5": p.purple + "88",
      "editorBracketPairGuide.activeBackground6": p.orange + "88",
      "editorBracketHighlight.foreground1": p.pink,
      "editorBracketHighlight.foreground2": p.cyan,
      "editorBracketHighlight.foreground3": p.yellow,
      "editorBracketHighlight.foreground4": p.green,
      "editorBracketHighlight.foreground5": p.purple,
      "editorBracketHighlight.foreground6": p.orange,
      "editorBracketHighlight.unexpectedBracket.foreground": p.red,
      "editorIndentGuide.background1": p.currentLine,
      "editorIndentGuide.activeBackground1": p.purple + "66",
      "editorWhitespace.foreground": "#3D3A4F88",
      "editorRuler.foreground": p.currentLine,
      "editorError.foreground": p.red,
      "editorWarning.foreground": p.orange,
      "editorInfo.foreground": p.cyan,
      "editorHint.foreground": p.green,
      "editorGutter.background": p.background,
      "editorGutter.addedBackground": p.green,
      "editorGutter.modifiedBackground": p.cyan,
      "editorGutter.deletedBackground": p.red,
      "editorGutter.foldingControlForeground": p.mutedUi,

      // Sticky Scroll & Overview Ruler
      "editorStickyScroll.background": p.background,
      "editorStickyScrollHover.background": p.currentLine,
      "editorOverviewRuler.border": p.elevatedBg,
      "editorOverviewRuler.findMatchForeground": p.orange,
      "editorOverviewRuler.errorForeground": p.red,
      "editorOverviewRuler.warningForeground": p.orange,
      "editorOverviewRuler.infoForeground": p.cyan,
      "editorOverviewRuler.addedForeground": p.green,
      "editorOverviewRuler.modifiedForeground": p.cyan,
      "editorOverviewRuler.deletedForeground": p.red,

      // Minimap
      "minimap.background": p.background,
      "minimap.selectionHighlight": p.selection,
      "minimap.findMatchHighlight": "#FFB86C88",
      "minimap.errorHighlight": p.red,
      "minimap.warningHighlight": p.orange,
      "minimapGutter.addedBackground": p.green,
      "minimapGutter.modifiedBackground": p.cyan,
      "minimapGutter.deletedBackground": p.red,

      // Diff & Merge Editor
      "diffEditor.insertedTextBackground": "#50FA7B20",
      "diffEditor.removedTextBackground": "#FF555520",
      "diffEditor.insertedLineBackground": "#50FA7B14",
      "diffEditor.removedLineBackground": "#FF555514",
      "diffEditor.diagonalFill": "#3D3A4F44",
      "merge.currentHeaderBackground": "#50FA7B33",
      "merge.currentContentBackground": "#50FA7B18",
      "merge.incomingHeaderBackground": "#BD93F933",
      "merge.incomingContentBackground": "#BD93F918",
      "merge.border": p.subtleBorder,

      // Peek View
      "peekView.border": p.purple,
      "peekViewEditor.background": p.background,
      "peekViewEditor.matchHighlightBackground": "#FFB86C44",
      "peekViewResult.background": p.chromeBg,
      "peekViewResult.fileForeground": p.foreground,
      "peekViewResult.lineForeground": p.mutedUi,
      "peekViewResult.matchHighlightBackground": "#FFB86C44",
      "peekViewResult.selectionBackground": p.selection,
      "peekViewResult.selectionForeground": p.foreground,
      "peekViewTitle.background": p.chromeBg,
      "peekViewTitleDescription.foreground": p.mutedUi,
      "peekViewTitleLabel.foreground": p.foreground,

      // Sidebar & Activity Bar
      "activityBar.background": p.chromeBg,
      "activityBar.foreground": p.foreground,
      "activityBar.inactiveForeground": p.comment,
      "activityBar.border": p.elevatedBg,
      "activityBar.activeBorder": p.purple,
      "activityBar.activeBackground": p.background,
      "activityBarBadge.background": p.pink,
      "activityBarBadge.foreground": p.chromeBg,

      "sideBar.background": p.chromeBg,
      "sideBar.foreground": p.foreground,
      "sideBar.border": p.elevatedBg,
      "sideBarTitle.foreground": p.foreground,
      "sideBarSectionHeader.background": p.background,
      "sideBarSectionHeader.foreground": p.foreground,
      "sideBarSectionHeader.border": p.elevatedBg,
      "tree.indentGuidesStroke": p.subtleBorder,

      // Title Bar, Command Center, Tabs & Editor Groups
      "titleBar.activeBackground": p.chromeBg,
      "titleBar.activeForeground": p.foreground,
      "titleBar.inactiveBackground": p.chromeBg,
      "titleBar.inactiveForeground": p.comment,
      "titleBar.border": p.elevatedBg,
      "commandCenter.background": p.background,
      "commandCenter.activeBackground": p.currentLine,
      "commandCenter.border": p.subtleBorder,
      "commandCenter.foreground": p.foreground,

      "editorGroup.border": p.elevatedBg,
      "editorGroup.dropBackground": "#BD93F922",
      "editorGroupHeader.tabsBackground": p.chromeBg,
      "editorGroupHeader.tabsBorder": p.elevatedBg,
      "editorGroupHeader.noTabsBackground": p.chromeBg,
      "tab.activeBackground": p.background,
      "tab.activeForeground": p.foreground,
      "tab.activeBorderTop": p.purple,
      "tab.border": p.chromeBg,
      "tab.inactiveBackground": p.chromeBg,
      "tab.inactiveForeground": p.mutedUi,
      "tab.hoverBackground": p.currentLine,
      "tab.hoverForeground": p.foreground,
      "tab.unfocusedActiveBackground": p.background,
      "tab.unfocusedActiveForeground": p.mutedUi,
      "tab.unfocusedActiveBorderTop": p.subtleBorder,
      "tab.activeModifiedBorder": p.orange,

      // Status Bar, Panel & Debug
      "statusBar.background": p.chromeBg,
      "statusBar.foreground": p.foreground,
      "statusBar.border": p.elevatedBg,
      "statusBar.debuggingBackground": p.red,
      "statusBar.debuggingForeground": p.foreground,
      "statusBar.noFolderBackground": p.chromeBg,
      "statusBar.noFolderForeground": p.foreground,
      "statusBarItem.activeBackground": p.selection,
      "statusBarItem.hoverBackground": p.currentLine,
      "statusBarItem.remoteBackground": p.purple,
      "statusBarItem.remoteForeground": p.chromeBg,
      "debugToolBar.background": p.chromeBg,

      "panel.background": p.chromeBg,
      "panel.border": p.elevatedBg,
      "panelTitle.activeBorder": p.purple,
      "panelTitle.activeForeground": p.foreground,
      "panelTitle.inactiveForeground": p.mutedUi,

      // Menus, Widgets, Lists, Inputs, Dropdowns & Scrollbar
      "menu.background": p.chromeBg,
      "menu.foreground": p.foreground,
      "menu.selectionBackground": p.selection,
      "menu.selectionForeground": p.foreground,
      "menu.separatorBackground": p.subtleBorder,
      "menu.border": p.subtleBorder,

      "editorWidget.background": p.chromeBg,
      "editorWidget.foreground": p.foreground,
      "editorWidget.border": p.subtleBorder,
      "editorSuggestWidget.background": p.chromeBg,
      "editorSuggestWidget.border": p.subtleBorder,
      "editorSuggestWidget.foreground": p.foreground,
      "editorSuggestWidget.selectedBackground": p.selection,
      "editorSuggestWidget.selectedForeground": p.foreground,
      "editorSuggestWidget.highlightForeground": p.cyan,
      "editorHoverWidget.background": p.chromeBg,
      "editorHoverWidget.border": p.subtleBorder,

      "list.activeSelectionBackground": p.purple + "2E",
      "list.activeSelectionForeground": p.foreground,
      "list.activeSelectionIconForeground": p.purple,
      "list.focusBackground": p.purple + "2E",
      "list.focusForeground": p.foreground,
      "list.focusOutline": p.purple + "00",
      "list.hoverBackground": p.purple + "14",
      "list.hoverForeground": p.foreground,
      "list.inactiveSelectionBackground": p.purple + "1A",
      "list.inactiveSelectionForeground": p.foreground,
      "list.dropBackground": p.purple + "26",
      "list.highlightForeground": p.cyan,
      "list.errorForeground": p.red,
      "list.warningForeground": p.orange,
      "listFilterWidget.background": p.chromeBg,
      "listFilterWidget.outline": p.purple,
      "listFilterWidget.noMatchesOutline": p.red,

      "input.background": p.background,
      "input.border": p.subtleBorder,
      "input.foreground": p.foreground,
      "input.placeholderForeground": p.comment,
      "inputOption.activeBackground": p.selection,
      "inputOption.activeBorder": p.purple,
      "inputOption.activeForeground": p.foreground,
      "inputValidation.errorBackground": p.chromeBg,
      "inputValidation.errorBorder": p.red,
      "inputValidation.infoBackground": p.chromeBg,
      "inputValidation.infoBorder": p.cyan,
      "inputValidation.warningBackground": p.chromeBg,
      "inputValidation.warningBorder": p.orange,

      "dropdown.background": p.chromeBg,
      "dropdown.listBackground": p.chromeBg,
      "dropdown.border": p.subtleBorder,
      "dropdown.foreground": p.foreground,

      "button.background": p.purple,
      "button.foreground": p.chromeBg,
      "button.hoverBackground": p.pink,
      "button.secondaryBackground": p.currentLine,
      "button.secondaryForeground": p.foreground,
      "button.secondaryHoverBackground": p.selection,
      "checkbox.background": p.background,
      "checkbox.border": p.subtleBorder,
      "checkbox.foreground": p.green,
      "badge.background": p.purple,
      "badge.foreground": p.chromeBg,
      "progressBar.background": p.pink,

      "scrollbar.shadow": "#00000000",
      "scrollbarSlider.background": p.comment + "33",
      "scrollbarSlider.hoverBackground": p.comment + "66",
      "scrollbarSlider.activeBackground": p.purple + "88",

      // Polish: toolbars, banners, charts, extensions
      "toolbar.hoverBackground": p.purple + "22",
      "toolbar.activeBackground": p.purple + "33",
      "sideBar.dropBackground": p.purple + "22",
      "activityBar.dropBorder": p.purple,
      "extensionButton.prominentBackground": p.purple,
      "extensionButton.prominentForeground": p.chromeBg,
      "extensionButton.prominentHoverBackground": p.pink,
      "extensionBadge.remoteBackground": p.purple,
      "extensionBadge.remoteForeground": p.chromeBg,
      "banner.background": p.currentLine,
      "banner.foreground": p.foreground,
      "banner.iconForeground": p.cyan,
      "problemsErrorIcon.foreground": p.red,
      "problemsWarningIcon.foreground": p.orange,
      "problemsInfoIcon.foreground": p.cyan,
      "editorMarkerNavigation.background": p.chromeBg,
      "editorOverviewRuler.bracketMatchForeground": p.purple,
      "editorOverviewRuler.selectionHighlightForeground": p.purple + "88",
      "editorOverviewRuler.wordHighlightForeground": p.cyan + "88",
      "terminal.border": p.elevatedBg,
      "terminal.findMatchBackground": p.orange + "55",
      "terminal.findMatchHighlightBackground": p.yellow + "33",
      "charts.red": p.red,
      "charts.orange": p.orange,
      "charts.yellow": p.yellow,
      "charts.green": p.green,
      "charts.blue": p.purple,
      "charts.purple": p.pink,
      "charts.foreground": p.foreground,
      "charts.lines": p.comment,

      // Breadcrumbs, Notifications & Testing
      "breadcrumb.background": p.background,
      "breadcrumb.foreground": p.mutedUi,
      "breadcrumb.focusForeground": p.foreground,
      "breadcrumb.activeSelectionForeground": p.cyan,
      "breadcrumbPicker.background": p.chromeBg,
      "notifications.background": p.chromeBg,
      "notifications.foreground": p.foreground,
      "notifications.border": p.subtleBorder,
      "notificationsErrorIcon.foreground": p.red,
      "notificationsWarningIcon.foreground": p.orange,
      "notificationsInfoIcon.foreground": p.cyan,
      "testing.iconPassed": p.green,
      "testing.iconFailed": p.red,
      "testing.iconErrored": p.red,
      "testing.iconQueued": p.orange,
      "testing.iconSkipped": p.comment,

      // Command Palette & Quick Input
      "quickInput.background": p.chromeBg,
      "quickInput.foreground": p.foreground,
      "pickerGroup.border": p.subtleBorder,
      "pickerGroup.foreground": p.purple,
      "keybindingLabel.foreground": p.foreground,

      // Settings Editor
      "settings.dropdownBackground": p.chromeBg,
      "settings.dropdownBorder": p.subtleBorder,
      "settings.headerForeground": p.foreground,
      "settings.modifiedItemIndicator": p.orange,

      // Chat & Modern Activity Bar
      "chat.slashCommandBackground": p.selection,
      "chat.slashCommandForeground": p.cyan,
      "chat.editedFileForeground": p.orange,
      "modernActivityBar.border": p.elevatedBg,
      "modernActivityBarItem.activeBackground": p.currentLine,
      "modernActivityBarItem.hoverBackground": p.currentLine,

      // Welcome Page
      "welcomePage.tileBackground": p.chromeBg,
      "welcomePage.progress.foreground": p.purple,

      // Tab, Status Bar, Panel & Button States
      "tab.activeBorder": p.background,
      "tab.selectedBorderTop": p.purple,
      "tab.unfocusedActiveBorder": p.background,
      "tab.unfocusedHoverBackground": p.currentLine,
      "editorGroupHeader.connectedTabsBackground": p.chromeBg,
      "statusBar.inactiveBackground": p.chromeBg,
      "statusBar.focusBorder": p.purple,
      "statusBarItem.focusBorder": p.purple,
      "statusBarItem.hoverForeground": p.foreground,
      "statusBarItem.prominentBackground": p.selection,
      "terminal.tab.activeBorder": p.purple,
      "panelInput.border": p.subtleBorder,
      "button.border": p.subtleBorder,
      "notificationCenterHeader.background": p.chromeBg,
      "notificationCenterHeader.foreground": p.foreground,

      // Git Decorations
      "gitDecoration.addedResourceForeground": p.green,
      "gitDecoration.modifiedResourceForeground": p.cyan,
      "gitDecoration.deletedResourceForeground": p.red,
      "gitDecoration.untrackedResourceForeground": p.yellow,
      "gitDecoration.ignoredResourceForeground": p.comment,
      "gitDecoration.conflictingResourceForeground": p.orange,
      "gitDecoration.renamedResourceForeground": p.purple,

      // Terminal ANSI Colors
      "terminal.background": p.chromeBg,
      "terminal.foreground": p.foreground,
      "terminal.selectionBackground": p.selection,
      "terminalCursor.foreground": p.pink,
      "terminalCursor.background": p.chromeBg,
      "terminal.ansiBlack": p.chromeBg,
      "terminal.ansiBrightBlack": p.comment,
      "terminal.ansiRed": p.red,
      "terminal.ansiBrightRed": "#FF6E6E",
      "terminal.ansiGreen": p.green,
      "terminal.ansiBrightGreen": "#69FF94",
      "terminal.ansiYellow": p.yellow,
      "terminal.ansiBrightYellow": "#FFFFA5",
      "terminal.ansiBlue": p.purple,
      "terminal.ansiBrightBlue": "#D6ACFF",
      "terminal.ansiMagenta": p.pink,
      "terminal.ansiBrightMagenta": "#FF92DF",
      "terminal.ansiCyan": p.cyan,
      "terminal.ansiBrightCyan": "#A4FFFF",
      "terminal.ansiWhite": p.foreground,
      "terminal.ansiBrightWhite": "#FFFFFF"
    },
    tokenColors: [
      {
        name: "Comments",
        scope: [
          "comment",
          "punctuation.definition.comment",
          "comment.block.documentation"
        ],
        settings: {
          foreground: p.comment,
          fontStyle: "italic"
        }
      },
      {
        name: "Strings",
        scope: [
          "string",
          "string.quoted",
          "string.template",
          "punctuation.definition.string"
        ],
        settings: {
          foreground: p.yellow
        }
      },
      {
        name: "String Escapes & Regex",
        scope: [
          "constant.character.escape",
          "string.regexp",
          "punctuation.definition.template-expression"
        ],
        settings: {
          foreground: p.pink
        }
      },
      {
        name: "Keywords & Control Flow",
        scope: [
          "keyword",
          "keyword.control",
          "storage.type",
          "storage.modifier"
        ],
        settings: {
          foreground: p.pink,
          fontStyle: "italic"
        }
      },
      {
        name: "Operators & Arrow",
        scope: [
          "keyword.operator",
          "storage.type.function.arrow"
        ],
        settings: {
          foreground: p.pink
        }
      },
      {
        name: "Functions & Methods",
        scope: [
          "entity.name.function",
          "meta.function-call",
          "support.function",
          "variable.function"
        ],
        settings: {
          foreground: p.green
        }
      },
      {
        name: "Classes & Types",
        scope: [
          "entity.name.type",
          "entity.name.class",
          "entity.other.inherited-class",
          "support.type",
          "support.type.builtin",
          "support.class",
          "support.class.component"
        ],
        settings: {
          foreground: p.cyan,
          fontStyle: "italic"
        }
      },
      {
        name: "Constants & Numbers",
        scope: [
          "constant.numeric",
          "constant.language",
          "constant.character",
          "support.constant",
          "variable.other.constant",
          "entity.name.constant"
        ],
        settings: {
          foreground: p.purple
        }
      },
      {
        name: "Parameters & Language Variables",
        scope: [
          "variable.parameter",
          "variable.language"
        ],
        settings: {
          foreground: p.orange,
          fontStyle: "italic"
        }
      },
      {
        name: "Decorators & Annotations",
        scope: [
          "meta.decorator",
          "punctuation.decorator",
          "storage.type.annotation"
        ],
        settings: {
          foreground: p.purple,
          fontStyle: "italic"
        }
      },
      {
        name: "Variables & Properties",
        scope: [
          "variable",
          "variable.other.readwrite",
          "variable.other.object",
          "variable.other.property",
          "variable.other.object.property"
        ],
        settings: {
          foreground: p.foreground
        }
      },
      {
        name: "Punctuation",
        scope: [
          "punctuation.separator",
          "punctuation.terminator",
          "punctuation.accessor",
          "meta.brace"
        ],
        settings: {
          foreground: p.foreground
        }
      },
      {
        name: "HTML / JSX Tags",
        scope: [
          "entity.name.tag",
          "punctuation.definition.tag"
        ],
        settings: {
          foreground: p.pink
        }
      },
      {
        name: "HTML / JSX Attributes",
        scope: [
          "entity.other.attribute-name"
        ],
        settings: {
          foreground: p.green,
          fontStyle: "italic"
        }
      },
      {
        name: "CSS Selectors & Units",
        scope: [
          "entity.other.attribute-name.class.css",
          "entity.other.attribute-name.id.css",
          "keyword.other.unit"
        ],
        settings: {
          foreground: p.pink
        }
      },
      {
        name: "CSS Properties & JSON Keys",
        scope: [
          "support.type.property-name.css",
          "support.type.property-name.scss",
          "support.type.property-name.json",
          "support.type.property-name"
        ],
        settings: {
          foreground: p.cyan
        }
      },
      {
        name: "Markdown Headings",
        scope: [
          "markup.heading",
          "entity.name.section.markdown",
          "punctuation.definition.heading.markdown"
        ],
        settings: {
          foreground: p.purple,
          fontStyle: "bold"
        }
      },
      {
        name: "Markdown Bold, Italic, Quote & List",
        scope: [
          "markup.bold"
        ],
        settings: {
          foreground: p.orange,
          fontStyle: "bold"
        }
      },
      {
        scope: [
          "markup.italic"
        ],
        settings: {
          foreground: p.pink,
          fontStyle: "italic"
        }
      },
      {
        scope: [
          "markup.quote"
        ],
        settings: {
          foreground: p.comment,
          fontStyle: "italic"
        }
      },
      {
        scope: [
          "punctuation.definition.list.begin.markdown"
        ],
        settings: {
          foreground: p.pink
        }
      },
      {
        name: "Markdown Code & Links",
        scope: [
          "markup.inline.raw",
          "markup.fenced_code.block"
        ],
        settings: {
          foreground: p.green
        }
      },
      {
        scope: [
          "markup.underline.link"
        ],
        settings: {
          foreground: p.cyan
        }
      },
      {
        name: "Invalid",
        scope: [
          "invalid",
          "invalid.illegal"
        ],
        settings: {
          foreground: p.red,
          fontStyle: "underline"
        }
      }
    ],
    semanticTokenColors: {
      keyword: { foreground: p.pink, italic: true },
      string: p.yellow,
      function: p.green,
      method: p.green,
      class: { foreground: p.cyan, italic: true },
      type: { foreground: p.cyan, italic: true },
      interface: { foreground: p.cyan, italic: true },
      enum: { foreground: p.cyan, italic: true },
      enumMember: p.purple,
      number: p.purple,
      "variable.readonly": p.purple,
      parameter: { foreground: p.orange, italic: true },
      decorator: { foreground: p.purple, italic: true },
      variable: p.foreground,
      property: p.foreground,
      comment: { foreground: p.comment, italic: true }
    }
  };
}

function relativeLuminance(hex) {
  const clean = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const theme = buildTheme(palette);
const outDir = path.join(__dirname, "themes");
const outPath = path.join(outDir, "dracula-pro-inspired-color-theme.json");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(theme, null, 2) + "\n", "utf8");
console.log(`Generated ${outPath}`);

if (process.argv.includes("--check")) {
  const roles = [
    ["foreground", palette.foreground],
    ["keyword (pink)", palette.pink],
    ["string (yellow)", palette.yellow],
    ["function (green)", palette.green],
    ["class/type (cyan)", palette.cyan],
    ["constant/number (purple)", palette.purple],
    ["parameter (orange)", palette.orange],
    ["comment (muted)", palette.comment]
  ];
  let allPass = true;
  for (const [name, color] of roles) {
    const ratio = contrastRatio(color, palette.background);
    const pass = ratio >= 4.5;
    if (!pass) allPass = false;
    console.log(`${pass ? "PASS" : "FAIL"} ${name.padEnd(26)} ${color} -> ${ratio.toFixed(2)}:1`);
  }
  if (!allPass) process.exit(1);
}
