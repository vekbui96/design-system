# Changelog

Every release is a git tag (`vX.Y.Z`); sites pin it as `github:vekbui96/design-system#vX.Y.Z`.
Semver: a renamed class or role is major, a new component, role or theme is minor, a value fix is patch.

## 1.2.0 - not released

Additive and opt-in: a site that moves its pin from 1.1.0 looks the same until it imports one of the new files.
For the private Commons homepage ("The Hand": apps as a fanned hand of cards on a table).

- **`table` theme**: a deep cobalt card table, white text, yellow focus ring; darker in dark mode.
- **`playing-card` theme**: warm card stock with dark ink, light in both modes, for cards and sheets on the
  table. It also carries an illustration palette, `--art-*` (15 colours, decoration only).
  Both are meant to be used scoped (`scoped/table.css`, `scoped/playing-card.css`).
- **`optin/playcard.css`** (new export `./optin/*`, never part of `components.css`): `ui-playcard`
  (`__title`, `__art`, `__text`, `__live`, `--end`, `--behind`) and `ui-poster` headings.
- **`fonts/hand.css`**: Grenze (Omnibus-Type, SIL OFL 1.1, licence text included), Latin subset, 38 KB.
- No new roles, and `components.css`, `base.css`, `tokens.css` and the existing themes are unchanged apart
  from the version line, so Ops, NFC controls, the portfolio and CardLens look the same.

## 1.1.0 - 2026-12-13

Additive: a site that moves its pin from 1.0.0 looks the same until it uses something new.
Requested by the Riftbound Matchup Companion UI review (DS-1 to DS-6), approved by Ve (delegated) 2026-12-13.

- **Scoped themes (DS-1).** `dist/scoped/<theme>.css` for every theme (export `./scoped/*`): set
  `data-theme="<theme>"` on any element and that subtree takes the theme; add `dark` or `light`
  (`data-theme="portfolio dark"`) to force its mode. Also covers the portfolio's scoped dark mode request.
- **`riftbound` theme (DS-1).** Dark only: ink-navy surfaces, parchment text, gold accent, the commons font
  stacks. Usable page-wide (`themes/riftbound.css`) or on a subtree (`scoped/riftbound.css`).
- **Domain colour roles (DS-2).** `--domain-{fury,calm,mind,body,chaos,order}`, `-soft`, `-fg`, in every theme
  and mode, plus `ui-badge--domain-<d>`.
- **Threat levels (DS-3).** `--threat-{critical,high,medium,low}`, `-bg`, `-fg`, and
  `ui-badge--threat-<level>`. Critical is filled, high has an edge, medium and low are soft fills.
- **`ui-segmented--lg` (DS-4).** Opt-in 44px options on every pointer. The default size is unchanged.
- **`ui-disclosure` (DS-5).** `<details>`/`<summary>` or a button with `aria-expanded`; a rotating arrow,
  44px rows, the shared focus ring; `--quiet` for provenance lines.
- **Outlined and dashed tones (DS-6).** `ui-badge--outline`, `ui-badge--dashed` (with any tone),
  `ui-badge--neutral`, and `ui-chip--dashed`, e.g. to mark AI analysis apart from sourced advice. Also the
  outlined tag CardLens asked for.
- JS export: `domains`, `threats` (and the `Domain`, `Threat` types); `roles` includes the new roles.
- Tests: AA contrast for every new pair, a minimum colour difference within the domain and threat families,
  the scoped cascade in every page context, and the commons-theme equivalence allows exactly the roles added
  since 1.0.0.

Adopting: move the pin to `#v1.1.0`. Commons' `tokens.test.ts` lists every token the shared components use
for the NFC contract (`docs/nfc-controls-contract.md` "Token roles"); add the `--domain-*` and `--threat-*`
ranges there when moving the pin.

## 1.0.0 - 2026-12-05

DTCG tokens, the commons, portfolio and cardlens themes, the `ui-*` component CSS and Storybook.
