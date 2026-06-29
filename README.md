# Aurora Hub

The community registry for [Aurora Player](https://github.com/Wilk087/Aurora) plugins and themes.

## Using Aurora Hub

Open Aurora Player → Settings → Hub. The registry loads automatically.
Plugins and themes are installed with one click.

> **Security notice:** Plugins run with full, unsandboxed access to your
> system. Aurora Hub does not review or audit plugin code. Only install
> plugins from authors you trust.

## Submitting a plugin

1. Fork this repo and add your plugin zip to `plugins/`
2. Host your zip somewhere stable (GitHub Releases, jsDelivr, your own CDN)
3. Add an entry to `index.json` — see the schema below
4. Open a pull request

Your plugin must:
- Include a `manifest.json` with at minimum `id`, `name`, `author`, `version`, `description`, `main`
- Include a `LICENSE` file declaring the plugin's license
- Work without requiring additional native dependencies by default
- Not contain malware, telemetry that exfiltrates user data, or cryptocurrency miners

Aurora Player is licensed GPL-3.0. Plugins are independent works loaded at
runtime by user choice and are not required to be GPL-compatible.

## Submitting a theme

Same process — add the theme JSON to `themes/` and an entry to `index.json`.
The `downloadUrl` should point directly to the `.json` file.

## index.json schema

\`\`\`json
{
  "updatedAt": "ISO 8601 timestamp",
  "plugins": [
    {
      "id": "unique-kebab-id",
      "name": "Display Name",
      "author": "Your Name",
      "description": "One sentence.",
      "version": "1.0.0",
      "tags": ["optional", "tags"],
      "downloadUrl": "https://...",
      "homepageUrl": "https://..."
    }
  ],
  "themes": [ /* same shape */ ]
}
\`\`\`

## Disclaimer

Aurora Hub is a community index. Entries are not audited for security or
correctness. The maintainers of Aurora Player and Aurora Hub accept no
liability for damage caused by plugins or themes installed through this registry.

