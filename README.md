# CSSOM and CSS Value Pipeline

A browser test page that reveals how the CSSOM cascade and value pipeline behave when a stylesheet contains duplicate declarations — specifically to detect `@function` support.

## What it does

The page injects a stylesheet with two declarations for the same property:

```css
@function --double(--value <length>) returns <length> {
  result: calc(var(--value) * 2);
}

.test-element {
  /* Fallback first, @function call second */
  font-size: clamp(1rem, 2vw, 2rem);
  font-size: --double(1rem);

  /* Control: both values are widely supported */
  color: red;
  color: oklch(0.5 0.2 240);
}
```

It then reads back what the CSSOM actually retained via `CSSStyleRule.style.getPropertyValue()` and reports which declaration won per property.

**Key insight:** A browser that supports `@function` parses `--double(1rem)` as valid and applies cascade rules normally — the second declaration wins and the first is discarded. A browser that does not support `@function` treats `--double(1rem)` as invalid at parse time and strips it entirely, leaving only the `clamp()` fallback.

Open the page in different browsers to compare results.

## Development

```bash
vp install   # install dependencies
vp dev       # start dev server
vp build     # production build
vp check     # format, lint, and type check
```

Requires [Vite+](https://viteplus.dev/guide/) (`vp` CLI) and Bun.

## License

MIT
