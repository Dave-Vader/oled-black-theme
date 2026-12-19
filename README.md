# oled-black-theme

A true OLED black (`#000000`) dark theme for the Claude desktop app. The page, the strip behind the message box and the side areas are pure black; panels and menus sit only a hair lighter (`#111111`, `#1a1a1a`), text is near-white (`#f2f2f2`), and the accent is a warm orange. Red, green and amber keep their meaning for errors, success and warnings.

## Install

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Dave-Vader/oled-black-theme`, then **Add plugin** (`oled-black`).

At the prompt of a terminal session:

```
/plugin install oled-black --marketplace Dave-Vader/oled-black-theme
```

From a shell:

```bash
claude plugin install oled-black --marketplace Dave-Vader/oled-black-theme
```

Answer `y` to add the marketplace, then pick the user scope so it loads in every session.

This repository is private: installing needs GitHub access to it and a git credential for github.com on the machine (an SSH key, or `gh auth login` then `gh auth setup-git`).

## Notes

Permission prompts, code blocks and the message box itself keep the app's own look. The terminal draws no theme.
