# Changelog

All notable changes to Dishcart are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.5.0] - 2026-12-27

### Changed

- The card on a dashboard now looks like the page in the sidebar: separate
  panels, and list, dishes and cards in a bar at the bottom. With nothing below
  it, the card fills the screen; with other cards below, it is as high as its
  content. Without a title of its own it shows the name of the open tab.

### Added

- Card editor: *Look* (`design`) switches back to one frame with the tabs at
  the top, for a card between others.

## [1.4.1] - 2026-12-27

### Fixed

- iPhone: the upper part of the page stayed empty after a window was opened
  while the keyboard was still showing, for example the menu of an ingredient
  in the dish editor.

## [1.4.0] - 2026-12-27

### Changed

- Dishcart remembers where you were: search and filters of the dishes, text
  typed into "Add item" and whether "Recently bought" is open stay as they are
  when you look at something else and come back. Going back from a dish leads
  to the place in the overview where you left it.
- Shopping list: checking an item off shows at once, also with a slow
  connection. Without a connection the tap is kept and sent later, as in
  shopping mode. Messages appear at the bottom of the screen, where "Undo"
  is, so you see them when the list is scrolled down.
- Page in the sidebar: list, dishes and cards are now in a bar at the bottom,
  with icon and name, within reach of the thumb. It hides while you type. The
  card on a dashboard keeps its tabs at the top.
- Dishes: the filters are in one row that can be swiped; where more follow, it
  fades out and shows an arrow. The new filter button at its left opens a
  window with all filters at once and says how many are active. "Hidden" is
  the last filter in the row. Category and tags of a tile take one line.
- An open dish: "Add to list" stays at the bottom of the screen, and the result
  with "Undo" appears right above it. A pencil at the top edits the dish;
  duplicate, hide and delete are in the menu beside it. "Cook" is next to the
  portions.
- Dish editor: every ingredient takes one row with name, amount and a menu
  button. Behind it are "as needed", store category, position and "Remove";
  what you chose there is shown below the ingredient.
- Settings: a short overview leads to a page for each list, instead of one long
  page. The back button of the phone goes to the overview first.
- Shopping mode has a button with its name instead of only a cart.
- Text on coloured buttons and customer cards is black or white, whichever is
  easier to read on that colour, for example black on an orange theme. Short
  remarks such as "already on the list" are larger and no longer slanted.
- Empty views say what to do next and have a button for it, for example "Create
  a dish" or, when nothing was found, "Reset search and filters".
- Items of the list are "removed" instead of "deleted", because "Undo" and "Add"
  bring them back. The categories of the shopping list are called "Store
  categories" everywhere, to tell them from the categories of dishes.
- Short animations show what happens: a checked item keeps its check mark for a
  moment and folds away, windows and menus appear and leave softly, "Undo"
  comes in from below. Changes made on other devices and the tabs are not
  animated. With "reduce motion" set on the device there are no animations.
- Buttons show that they are pressed. In the Home Assistant app, checking an
  item off in the list vibrates like in shopping mode, and so do errors.
- Card on a dashboard: with a fixed number of rows in the "Layout" tab, the
  card scrolls inside instead of covering the cards below it.
- After closing a menu or window, the keyboard focus is back on the button that
  opened it.
- Questions before deleting something or discarding your input highlight the
  safe button ("Cancel", "Keep editing") instead of the deleting one. The
  Escape key closes them, too.

### Fixed

- Messages about a single thing use the singular ("1 ingredient is on the
  list"), and "Undo" says so when nothing could be taken back.
- Users who are not admins can open the settings to change suggestions and usual
  purchase amounts, as described; the gear icon was missing for them.
- A dish opened from further down the overview starts at its top instead of
  somewhere in the ingredients.
- When adding or changing an item fails, the reason is shown in the open window
  instead of behind it.
- The page in the sidebar follows the text size set in the theme, like the
  card on a dashboard. With very large text, tabs and buttons continue in the
  next row instead of overlapping, and names of cards are no longer cut off.
- Long words such as "Donaudampfschifffahrtskapitänsmützen" are split instead
  of running out of the screen.

## [1.3.0] - 2026-12-25

### Added

- Shopping list: "Undo" after checking off an item, deleting it or clearing
  "Recently bought". It appears at the bottom of the list for a few seconds
  and brings the items back with quantity, note and category. Items that still
  have to be bought come back in Bring! too.
- Shopping mode: the cart button next to the title shows the list full screen
  with large rows; a tap anywhere on a row checks the item off. Checked items
  stay in place, so a wrong tap is undone by a second one. The screen stays
  on, and the customer cards are one tap away. Without a connection in the
  shop, items can still be checked off; Dishcart sends them as soon as Home
  Assistant can be reached again.
- Dish editor: "Paste as text" adds a whole list of ingredients at once, for
  example copied from a recipe page. Dishcart reads one ingredient per line,
  with amounts such as "1 ½ tsp", "2-3 onions" or "ca. 200 ml", takes over
  "for 4 servings" for a new dish and marks "to taste" as "As needed". You
  can check and change everything before saving.
- Dishes: a preparation, typed or pasted as text with one line per step. The
  dish shows the steps below the ingredients.
- Cooking view: *Cook* opens a dish with preparation full screen, with large
  text, the ingredients for the chosen portions and the steps to tap off.
  Times in a step such as "20 minutes" become timers that ring while the view
  is open. The screen stays on.
- Several items at once: type "Milk, 6 eggs, 1.5 kg potatoes" or paste a list
  with one item per line into the add field. A sheet shows how the text was
  read; leave items out or add everything with one tap. Suggestions complete
  the item being typed.
- Tapping the empty add field shows items you buy often and that are not on
  the list, so the usual things can be added without typing.
- Dishes: the search also looks through the ingredients. "Rice, pepper"
  finds every dish with both, and each tile says which ingredients matched.
  Dishes with the word in their name come first.
- Action `dishcart.get_list`: returns the open items sorted by store category,
  as data and as a text ready to send. An automation can keep the current list
  as a notification on a phone, where it can be read without a connection.

### Changed

- When the connection to Home Assistant breaks during an action, the card now
  says so instead of "Something went wrong".
- The back button or back gesture of the phone now closes what is open in
  Dishcart first: a dialog, the editor, a dish, a customer card or the
  settings. Before, it always left the page.
- Dish editor and customer card editor: the back arrow and "Cancel" ask
  before they throw away unsaved input. Without changes the editor closes at
  once, as before.
- Singular and plural are the same item: "1 onion" from a dish, from Alexa or
  typed in is added to the "2 onions" on the list instead of making a second
  item. Works for common foods and household items in German and English, also
  at the end of compound words such as "Cherrytomaten". The dish shows
  "already on the list" for them as well.
- New items get the right store category in the singular too, for example "Ei"
  or "Erdbeere".

### Fixed

- A very long number as quantity, for example a barcode in the description of
  a Bring! item, no longer causes an error that could stop the sync. Dishcart
  now keeps such a number as text.
- Dishes: *Undo* after "Add to list" left an item on the list when the dish
  has the same ingredient twice, for example butter for the dough and butter
  for the filling. Now both amounts are taken back.
- README: the example script for `dishcart.add_dish_to_list` stopped with
  "object is not iterable". Read the answer with `result['items']`;
  `result.items` means something else in templates.
- The card option "Keep screen on" stopped working after switching to another
  app and back.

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

[Unreleased]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.5.0...HEAD
[1.5.0]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.4.1...v1.5.0
[1.4.1]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/INF0RCUS/ha-dishcart/compare/v1.2.0...v1.3.0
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
