# LISBET website

The landing page for [lisbet.ai](https://lisbet.ai/) is a static site. It needs no build step or dependency installation.

## Preview

Run this command from the repository root and open [the local preview](http://127.0.0.1:8317/).

```sh
python3 -m http.server 8317 --bind 127.0.0.1
```

Check both themes on a phone and laptop. Tab through the controls and try both copy buttons. With JavaScript disabled, the theme follows the device and **View BibTeX** reveals the citation.

## Maintenance

- Edit the text, links, install command and BibTeX in `index.html`. Keep the citation aligned with the [LISBET README](https://github.com/BelloneLab/lisbet#citing-lisbet) and the command aligned with the [installation guide](https://docs.lisbet.ai/en/latest/getting_started/installation.html).
- Keep relative asset paths so the same files work at the GitHub Pages project URL and at the domain root. The two logo files are copies from `BelloneLab/lisbet` at commit `d3d09f3` under `docs/_static/`.
- The Latin [Inter](https://fontsource.org/fonts/inter) fonts come from `@fontsource-variable/inter` 5.3.2. The [SIL Open Font License](assets/fonts/OFL.txt) accompanies them.
