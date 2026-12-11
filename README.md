# matrix-theme

A Matrix-style look for the Claude desktop app: green phosphor text on black, large monospace type, thin green-outlined message boxes, and slow falling code behind the chat. It is dark mode only, and the rain is faint so text stays readable.

![Matrix theme preview](images/preview.png)

*The picture is an illustration of the look, drawn from the theme's own colors, fonts and rain, using sample text.*

Made by Nicholas James Dellinger. MIT licensed. This is an original fan-style theme and is not affiliated with any film studio.

## Install

At the prompt of a terminal session:

```
/plugin install matrix --marketplace NyxThe7th/matrix-theme
```

From a shell:

```
claude plugin install matrix --marketplace NyxThe7th/matrix-theme
```

In the desktop app, where `/plugin` does not run, use the shell command above. Answer `y` to add the marketplace, then pick a scope.

## Tuning

Colors, rain speed and density live in `hooks/register.tsx`: `COLUMNS` and `ROWS` set the rain, the `animation-duration` range sets its speed, the `style` block sets text size, and the `makeColors` block sets the palette.

## License

MIT License, Copyright (c) 2026 Nicholas James Dellinger. See [LICENSE](LICENSE).
