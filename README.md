# matrix-theme

A Matrix-style look for the Claude desktop app: green phosphor text on black, monospace type, thin green-outlined message boxes, and slow falling code behind the chat. It is dark mode only, and the rain is faint so text stays readable.

Made by Nicholas James Dellinger. MIT licensed.

## Install

At the prompt of a terminal session:

```
/plugin install matrix --marketplace NyxThe7th/matrix-theme
```

From a shell:

```
claude plugin install matrix --marketplace NyxThe7th/matrix-theme
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `NyxThe7th/matrix-theme`, then Add plugin.

Answer `y` to add the marketplace, then pick a scope.

## Tuning

Colors, rain speed and density live in `hooks/register.tsx`: `COLUMNS` and `ROWS` set the rain, the `animation-duration` range sets its speed, and the `makeColors` block sets the palette.
