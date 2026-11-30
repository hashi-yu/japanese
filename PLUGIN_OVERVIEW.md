## What you get

Translates BB's interface into Japanese across the sidebar, thread headers, composer, menus, tooltips, keyboard shortcuts, and all settings pages. Technical terms such as Git branches, Worktree, and pull requests keep familiar developer phrasing, while plugin names and provider names stay in English so they match documentation and CLI commands.

## How it works

- **Local dictionary and patterns**: Ships with over 300 exact UI phrases and 40 dynamic pattern rules covering relative timestamps, counts, file-type rows, usage percentages, and shortcut labels.
- **Safe exclusions**: Skips chat transcripts, Markdown bodies, code blocks, diffs, terminals, and editor contents so your conversations and source code are never altered.
- **Clean toggle and restore**: Turning the plugin off in Settings restores every replaced text node, attribute, and window title back to its original English text without reloading the server.

## Settings & customization

Open **Settings → Plugins → Japanese** to adjust behavior at any time:

- **Enable Japanese UI**: Turn translation on or off immediately across open windows.
- **Custom dictionary (JSON)**: Override any built-in translation or add new English-to-Japanese pairs in JSON format.
- **Collect untranslated UI text**: Record English UI labels that are not yet in the dictionary and copy them as a ready-to-edit JSON template with one click.

## Requirements & privacy

Runs entirely inside your BB client using a bundled local dictionary. No external translation API, API key, or network call is required.
