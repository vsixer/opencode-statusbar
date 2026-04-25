/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiPluginModule } from "@opencode-ai/plugin/tui";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const os = require("os") as typeof import("os");

// ─── Константы ───────────────────────────────────────────────────────────────

const PLUGIN_ID = "opencode-statusbar";

// Порядок ниже Quota (150) и sidebar (200)
const SLOT_ORDER = 300;

// ─── Утилиты ─────────────────────────────────────────────────────────────────

/** Заменяет /home/user → ~ для читаемости */
function shortenPath(p: string): string {
  const home = os.homedir();
  return p.startsWith(home) ? "~" + p.slice(home.length) : p;
}

// ─── TUI Plugin ──────────────────────────────────────────────────────────────

const tui: TuiPlugin = async (api) => {
  const dir = shortenPath(api.state.path.directory || process.cwd());
  const wt = api.state.path.worktree ? shortenPath(api.state.path.worktree) : "";
  const ver = api.app.version;

  // Показываем worktree только если он отличается от dir
  const showWorktree = wt && wt !== dir;

  api.slots.register({
    order: SLOT_ORDER,
    slots: {
      // Экран сессии: справа от поля ввода
      session_prompt_right(ctx, _props) {
        const t = ctx.theme;
        return (
          <box flexDirection="row" gap={2} paddingRight={1}>
            <text fg={t.textMuted}>📁 {dir}</text>
            {showWorktree && <text fg={t.textMuted}>⎇ {wt}</text>}
            <text fg={t.textMuted}>v{ver}</text>
          </box>
        );
      },
    },
  });
};

// ─── Экспорт ─────────────────────────────────────────────────────────────────

const plugin: TuiPluginModule & { id: string } = {
  id: PLUGIN_ID,
  tui,
};

export default plugin;
