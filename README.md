# opencode-statusbar

A TUI plugin for [OpenCode](https://github.com/opencode-ai/opencode) that displays the current working directory and OpenCode version in the session status bar.

## Features

- Shows the current working directory (`📁 ~/path/to/project`)
- Shows worktree path (`⎇ ~/path/to/worktree`) if it differs from the working directory
- Shows the current OpenCode version (`v1.x.x`)
- Home directory is shortened to `~` for readability

## Installation

Add the plugin to your OpenCode configuration:

```json
{
  "plugins": [
    "opencode-statusbar"
  ]
}
```

Or install from npm:

```bash
npm install opencode-statusbar
```

## Usage

The plugin registers a slot in `session_prompt_right` — to the right of the input field on the session screen.

The slot order is `300`, which places it below the Quota plugin (`150`) and the sidebar plugin (`200`).

## Requirements

| Peer dependency | Version |
|---|---|
| `@opencode-ai/plugin` | `*` |
| `@opentui/solid` | `*` |
| `solid-js` | `*` |

## License

MIT
