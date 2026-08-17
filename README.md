# Preset Select All

A small [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) extension that adds two buttons to the
"Create New Preset" / "Edit Preset" modal header, next to the preset name field:

- **Select All** — checks (or, if everything's already checked, unchecks) every parameter checkbox in
  the preset modal, including the collapsed "Advanced" and "Normally-Hidden" sections. Saves you from
  manually clicking a checkbox for every single setting when you just want to snapshot everything.
- **Select Currently Enabled** — checks only the parameters that are actually enabled/active right now
  on the main generate tab (same logic SwarmUI itself uses to decide what gets sent when you click
  Generate), and unchecks everything else.

## Installation

Clone/copy this folder into your SwarmUI install's `src/Extensions/` directory, then restart SwarmUI
(or use `update-windows.bat` / `update-linuxmac.sh`, which also rebuilds extensions).

## License

Released into the public domain under the [Unlicense](LICENSE).
