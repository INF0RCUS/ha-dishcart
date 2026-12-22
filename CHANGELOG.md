# Changelog

All notable changes to Dishcart are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2.0] - 2026-12-22

### Added

- Sensor "Open items" (`sensor.dishcart_open_items`, with German as system
  language `sensor.dishcart_offene_artikel`): the number of items on the
  Dishcart list that are not checked off yet, for example for a dashboard
  tile. It updates as soon as the list changes. Dishcart now appears as a
  service device that holds this sensor.

## [1.1.0] - 2026-12-20

### Added

- Dishes: an ingredient can be marked "As needed" in the dish editor, for
  example several sauces of which you pick one. Such ingredients are not
  selected when the dish is opened. The action `dishcart.add_dish_to_list`
  leaves them out unless `include_optional` is set.
- Dishes: a dice button next to the search opens a random dish. It picks
  from the dishes currently shown, so it keeps to the search and filters.

### Changed

- Dish editor: Enter in an ingredient field moves to the next field (name,
  then amount, then the next ingredient; after the last one a new row is
  added) instead of saving the dish.

### Fixed

- Tablets and computers with the sidebar shown: menus and dialogs appear in
  the middle of the Dishcart page and above the sidebar, instead of in the
  middle of the window, partly hidden behind the sidebar. The same applies
  to the full-screen view of a customer card.

## [1.0.8] - 2026-12-17

### Fixed

- Phones: with the keyboard open, menus and dialogs use the room up to the
  keyboard and the status bar, so the menu for an item fits without
  scrolling. If space is still short, only the fields scroll and the
  buttons stay visible instead of being cut off.

## [1.0.7] - 2026-12-17

### Changed

- Dish view: hints such as "Small amount, usually at home" always appear on
  their own line under the ingredient.

### Fixed

- Checkboxes and option buttons follow the theme (colour and rounding)
  instead of the browser's look. On iPhones with a dark theme, unchecked
  boxes showed as filled black circles.

## [1.0.6] - 2026-12-17

### Changed

- Sidebar page: menus and dialogs use the same glass look from the theme as
  the panels instead of a solid background.

### Fixed

- Phones: with the keyboard open, menus and dialogs sit just above the
  keyboard instead of reaching into the status bar.
- Dish editor: the buttons to move and remove an ingredient no longer
  overlap the category field, and the amount field shows a short example.

## [1.0.5] - 2026-12-17

### Fixed

- Sidebar page: customer cards, dialogs and the edit menu open full screen
  again instead of being cut off at the edges of a panel.
- Menus and dialogs (add or change an item, scan, confirm) open centred on
  the screen and stay above the on-screen keyboard on phones, so their
  buttons are no longer hidden.

### Changed

- Sidebar page: buttons, input fields, tiles, dialogs and menus on every tab
  and in the settings follow the theme's rounding.
- Customer card screen: dark background in the card's colour with the name
  on top, and the barcode with its number on a bright, rounded white panel.
- Customer cards: the "New card" button sits at the bottom right of the
  cards instead of taking a row of its own above them.

## [1.0.4] - 2026-12-17

### Fixed

- Sidebar page: the title in the top bar sits at the same place and in the
  same size as on Home Assistant's dashboards, on computers and phones.

## [1.0.3] - 2026-12-17

### Changed

- Sidebar page: input and buttons follow the theme's rounding, so they no
  longer run into the corners of strongly rounded panels (there the input
  becomes pill-shaped and the add and scan buttons round). The active tab is
  shown by colour and bold text instead of an underline.

## [1.0.2] - 2026-12-17

### Fixed

- Sidebar page: the theme background fills the whole window, not only the
  area behind the card.

### Changed

- Sidebar page: the title row is a top bar like on Home Assistant's
  dashboards (also under a phone's status bar), and tabs, input and list
  each sit in their own panel in the theme's card look, so a translucent
  theme shows its background between them. Dashboard cards are unchanged.
- Sidebar page: no more scroll bar when the content fits the screen.

## [1.0.1] - 2026-12-17

### Fixed

- Sidebar page: shows the dashboard background of the theme
  (`lovelace-background`), such as a background picture, and the card keeps
  the theme's card look (colour, transparency, rounded corners) instead of a
  plain full-screen area. Phones still use the whole width.

## [1.0.0] - 2026-12-17

First public release.

### Added

- Shopping list inside Home Assistant, sorted by store categories in the
  order you walk through the shop. Amounts of the same item are merged
  (1 l + 500 ml milk becomes 1.5 l); quantities and notes used before are
  suggested again and can be managed in the settings.
- Mirror to a Bring! list in both directions, including checking items off
  (optional, through the official Bring! integration).
- Alexa shopping list as an inbox: items added by voice, also with spoken
  amounts such as "zwei Tomaten" or "ein halbes Kilo Mehl", are moved into
  the list and sorted (optional, through the official Alexa Devices
  integration).
- Barcode scan from a photo, with your own names remembered per barcode and
  an optional product lookup on OpenFoodFacts that can be switched off.
- Dishes with photo or image link, recipe link, category, tags and
  portions: open a dish, choose the portions, and the ingredients go on the
  list with scaled amounts. Small amounts such as a pinch of salt are not
  preselected and become a usual purchase amount when chosen. "Undo" takes
  the ingredients just added back off the list.
- Action `dishcart.add_dish_to_list` for automations and scripts.
- Customer cards of the household: open one at the till and its barcode is
  shown full screen for the scanner; new cards can be added from a photo.
- Backup export and import (add or replace) with a preview, admins only.
- Sidebar page `/dishcart` for all users (option "Show in sidebar") and the
  dashboard card `custom:dishcart-card` with a visual editor.
- Settings for store categories, units, dish categories and tags (admins)
  and for usual purchase amounts and suggestions (everyone).
- English and German user interface, diagnostics with redacted content.

[Unreleased]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.8...v1.1.0
[1.0.8]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/INF0RCUS/ha-dishcart/releases/tag/v1.0.0
