# Dishcart

Dishes, ingredients and a sorted shopping list for Home Assistant, with
barcode scanning, Bring! sync and the Alexa shopping list as an inbox.

> **Status: 1.5.0.** Shopping list with a shopping mode, dishes with
> portions, photos and a cooking view, customer cards, backup, automations, a
> sidebar page and an open items sensor are done. What changed in each version
> is in [`CHANGELOG.md`](CHANGELOG.md).

## What it does

- Keeps your shopping list inside Home Assistant, sorted by store categories
  in the order you walk through the shop.
- Merges amounts when the same item is added twice (1 l + 500 ml milk becomes
  1.5 l) and remembers quantities and notes you used before. "1 onion" is
  added to the "2 onions" on the list, in German and English.
- Mirrors the list to [Bring!](#bring-mirror) in both directions, including
  checking items off, so it also works in the Bring! app (for example on a
  phone without mobile data).
- Picks up items you add with [Alexa](#alexa-inbox) and files them into the list.
- [Scans barcodes](#barcode-scan) from a photo and remembers your own names for
  products.
- Keeps your [dishes](#dishes) with photo, portions and ingredients: open a
  dish, choose the portions, and the ingredients go on the list with scaled
  amounts. An [action](#actions) does the same from automations.
- Keeps the household's [customer cards](#customer-cards) (loyalty cards of
  shops): open one at the till and its barcode is shown full screen for the
  scanner.
- Opens as its own page in the [sidebar](#the-card) for every user, or as a
  card on any dashboard.
- Works for every Home Assistant user; only admins change categories, units and
  the integration options.

Typical uses: a shared family shopping list on a wall tablet and on phones,
"Alexa, add milk" in the kitchen, and the Bring! app in the shop.

## Requirements

- Home Assistant **2026.12.2** or newer.
- Optional: the official [Bring!](https://www.home-assistant.io/integrations/bring/)
  integration for the mirror, and the official
  [Alexa Devices](https://www.home-assistant.io/integrations/alexa_devices/)
  integration for the Alexa inbox.

## Installation

**Marketplace / HACS (custom repository)**

1. In HACS, open the menu (⋮) → *Custom repositories*, add
   `https://github.com/INF0RCUS/ha-dishcart` with the category *Integration*.
2. Search for *Dishcart*, download it and restart Home Assistant.

**Manually**

1. Download the release and copy the folder `custom_components/dishcart` into
   the `custom_components` folder of your configuration
   (`/config/custom_components/dishcart`).
2. Restart Home Assistant.

**Set up**

1. *Settings → Devices & services → Add integration → Dishcart*, confirm.
   The setup asks nothing; Dishcart can be added only once.
2. *Dishcart* now appears in the sidebar. Optionally add the card to a
   dashboard as well (see [The card](#the-card)).
3. Optional: open *Configure* on the Dishcart entry to connect Bring! and
   Alexa (see [Options](#options)).

## Options

*Settings → Devices & services → Dishcart → Configure* (admins only). Saving
reloads Dishcart.

| Option | Default | What it does |
|---|---|---|
| Merge quantities | on | Adding an item that is already open adds up the quantities, also when one name is the plural of the other ("onion", "onions"). Off: the item is only reported as already on the list. |
| Keep recently bought items | 30 days | Checked items are removed after this many days. |
| Bring! list (mirror) | none | A to-do list that mirrors Dishcart in both directions. It must be able to add, change and remove items. |
| Bring! sync | on | Off pauses the mirror; changes are kept and sent later. |
| Alexa shopping list (inbox) | none | Items added there are moved to Dishcart. Must not be the Bring! list. |
| Look up product names (OpenFoodFacts) | on | After a scan, the card asks OpenFoodFacts for the product name (see [Privacy](#privacy)). |
| Show in sidebar | on | Dishcart as its own page in the sidebar (`/dishcart`) for all users, filling the screen without a dashboard. |
| Default portions | 2 | Base portions of new dishes (1–99). Existing dishes keep theirs. |

When a Bring! list is chosen for the first time, Dishcart asks whether to
**merge** both lists or to **replace** its own open items with those of Bring!.

## The card

**Easiest: the sidebar.** After setup, *Dishcart* appears in the sidebar
for every user (option *Show in sidebar*). The page shows shopping list,
dishes and cards over the whole screen, without a dashboard; on phones the
menu button at the top left opens the sidebar. *List*, *Dishes* and *Cards*
are in a bar at the bottom, within reach of the thumb; it hides while you type. It follows your theme like a
dashboard: a background the theme sets for dashboards (`lovelace-background`)
is shown behind it, and the card looks like the theme's other cards.

The integration also ships a dashboard card and loads it automatically; you
do not add a dashboard resource. Add it to a dashboard with *Add card →
Dishcart*, or in YAML:

```yaml
type: custom:dishcart-card
title: Shopping list      # optional, defaults to a translated title
show_done: collapsed      # collapsed | expanded | hidden
keep_screen_on: false     # keep the phone screen on while the card is open
compact: false            # smaller rows
start_view: list          # list | dishes | cards: which tab opens first
design: page              # page | card: like in the sidebar, or all in one frame
dish_view: tiles          # tiles | list: how dishes are shown
show_cards: true          # show the "Cards" tab
```

The card looks like the page in the sidebar: input, list and tabs each have a
panel of their own, and the tabs are at the bottom. With nothing below it, for
example alone in a view, the card fills the screen; with other cards below, it
is as high as its content. With `design: card` (*Look* in the card editor)
everything is in one frame with the tabs at the top, which takes less room
between other cards. If you do not set a title, the card shows the name of the
open tab.

The back button or back gesture of the phone closes what is open first, for
example a dialog, then the editor, then the dish. Only from one of the tabs it
leaves the page.

Using the list:

- Type an item and press Enter. A sheet opens with quantity buttons from
  earlier purchases, a note (e.g. "lactose-free") and the category. "Milk 1 l",
  "2 cucumbers" or "500 g flour" fill in the quantity right away. A word after
  a leading number only counts as unit if it is in the unit list.
- Several items at once: "Milk, 6 eggs, 1.5 kg potatoes", or paste a list with
  one item per line. One sheet shows how the text was read, so you can leave
  items out or add the text as one item after all ("Onions, red"). At most 50
  items at once.
- Tap the empty field to see what you buy often and what is not on the list
  yet. Tap one to add it without typing.
- Tap the box to check an item off, tap the name to change it.
- Tapped the wrong thing? After checking off, removing an item or clearing
  "Recently bought", *Undo* appears at the bottom for a few seconds and
  brings everything back, with quantity, note and category. Open items come
  back in Bring! too; items already bought only in Dishcart.
- In the shop, tap *Shopping* next to the title: **shopping mode** shows the
  list full screen with large rows and keeps the screen on. Tap anywhere on a
  row to check it off, tap again to undo. Checked items stay in place until
  you close the mode. If the connection breaks, go on checking off: Dishcart
  sends it as soon as Home Assistant can be reached again, as long as the page
  stays open. Browsers keep the screen on only if you open Home Assistant over
  HTTPS.
- The gear icon opens the settings, an overview with a page for each list.
  Admins rename, reorder, add or remove store categories, add or remove units,
  mark units as "small amount", manage dish categories and tags, and make or
  import a [backup](#backup). Everyone can change the usual purchase amounts and the
  suggestions: under *Suggestions* you see the quantities and notes
  remembered per item (the last 5 each) and can remove a wrong one, such as
  "10 l" milk, or forget an item.

## Dishes

The **Dishes** tab shows all dishes as tiles or as a list, with a search
field and a row of filters: tags (a dish must have every selected one),
categories and hidden dishes. Swipe the row to see more, or tap the filter
button at its left for a window with all of them. The search looks at dish names and ingredients: "rice, pepper" finds
every dish that has both, for example to use up what is left in the fridge.
Hidden dishes appear only with "Hidden". The dice button next to
the search opens a random dish from the ones shown, so filter first to pick,
for example, a random quick vegetarian dish.

- **New dish**: name, photo, portions (the amounts are for this many),
  category, tags, ingredients (quantity as text, e.g. "500 g" or "1 can"; an
  amount typed into the name, such as "1 Prise Salz", is moved to the quantity
  on saving; the button with the three dots has "as needed", store category,
  order and remove), preparation, recipe link (http/https only) and a note. Every
  user can create, change (pencil at the top of an open dish), duplicate, hide
  and delete dishes (menu beside the pencil); deleting asks first and cannot
  be undone.
- **Paste as text**: copy the ingredients of a recipe from a website or a
  message and paste them into the dish editor, one per line. Dishcart splits
  them into name and amount, takes over "for 4 servings" for a new dish and
  marks "to taste" or "optional" as *as needed*. "2-3 onions" becomes 3.
  Measures that are no unit in Dishcart ("2 cloves garlic") stay as text and
  do not scale; add them as a unit in the settings if you want that. You see
  all ingredients as rows and can change them before saving. Headings and
  lines that were left out are shown; after "Preparation" or "Instructions"
  nothing is read any more. The text stays on your Home Assistant.
- **Photo**: take or choose a photo (the card shrinks it to at most 1200 px
  and uploads it to `/config/dishcart/images/`) or paste an image link
  (http/https). Without a photo, the tile shows the category's emoji. A photo
  that no dish uses any more is deleted.
- **Portions**: in an open dish, − and + change the portions and all
  amounts follow, rounded to what you can buy: grams and millilitres to
  steps (e.g. 333 g → 335 g), pieces and cans up to whole numbers, small
  amounts up to halves. Amounts written as text stay as they are. The usual
  purchase amount (e.g. milk 1 l) does not scale.
- **Open a dish**: all ingredients are selected, except ingredients marked
  **as needed** in the dish editor (e.g. several sauces to choose from) and
  **small amounts**
  (tbsp, tsp, pinch or other units marked as small; also written as
  "eine Prise" or "1 Prise Salz"). Those show a hint;
  ingredients that are already on the list are marked too. When you select a
  small amount for the first time, the card asks for the usual purchase
  amount (e.g. "Milk: 1 l") and uses it from then on. *Add to list* puts the
  selected ingredients on the shopping list in one step, merged with what is
  already there, and Bring! gets them in one round. Tapped by mistake?
  *Undo* (shown for 10 seconds) takes them back off the list.
- **Preparation and cooking view**: type or paste the steps into the dish
  editor, one line per step (at most 50); numbers in front are removed. *Cook*
  in an open dish shows it full screen with large text, the ingredients for the
  chosen portions and the steps. Tap an ingredient or a step when it is done.
  Times in a step, such as "20 minutes", become timers with sound and
  vibration. Amounts inside the text of a step are not scaled.
- Default dish categories and tags are added once on the first start of
  0.2.0 and can be changed in the settings.

## Customer cards

The *Cards* tab keeps the household's loyalty and customer cards. Every user
sees and changes the same cards.

- **Add**: *New card*, then type the number or tap the barcode button and
  take a photo of the card's barcode. The photo fills in the number and the
  barcode type; a typed number suggests a type (EAN-13, EAN-8, UPC-A, else
  Code 128). Supported types: EAN-13, EAN-8, UPC-A, Code 128, Code 39, ITF,
  QR code, Data Matrix, PDF417 and Aztec. Choose a colour and an emoji, and
  optionally a note.
- **Show**: tap a tile. The card opens full screen, black on white in every
  theme, with the barcode as large as it fits and the number in large digits
  below it, and the screen is kept on while it is open. If the till cannot
  read it, the cashier can type the number.
- **Change or delete**: open the card and tap *Edit*.

Cards are part of the [backup](#backup) file. Shop logos are not used; name,
colour and emoji tell the cards apart. The tab works offline only as far as
Home Assistant does: without a connection to Home Assistant the card cannot
open.

## Backup

*Settings (gear icon) → Backup* (admins only).

- **Export** saves `dishcart-backup-<date>.json` with dishes, dish
  categories, tags, store categories, units, usual purchase amounts and
  customer cards. The
  shopping list and uploaded photos are not included; image links are. Your
  Home Assistant backup contains everything anyway; this file is for moving
  dishes to another installation or keeping a copy.
- **Import** reads such a file and shows what would happen before anything
  changes:
  - **Add** keeps everything and adds only what does not exist yet (same name
    = exists). Dishes keep their links to categories, tags and units of the
    same name.
  - **Replace** replaces those parts with the file (also all customer cards). The shopping list stays;
    items in a store category that is no longer there move to "Other".
- Dishes with an uploaded photo keep it only when you import into the same
  installation (where the file exists).
- Inside the Companion app the download may not start on every phone; use
  the browser then.

## Barcode scan

Tap the barcode button next to the add field and take a photo of the barcode
(EAN-13, EAN-8, UPC-A, UPC-E). A photo works in the Companion apps and in the
browser, also without HTTPS.

- Dishcart reads the barcode on the phone. If it has seen the barcode before,
  it proposes the name and category used then.
- Otherwise it asks OpenFoodFacts for the product name (if switched on, see
  [Privacy](#privacy)). Shorten the name if you like ("Oat drink" instead of
  "Example Barista Edition 1 l").
- If the product is unknown, type the name once. Dishcart remembers barcode,
  name and category for all users and devices.
- No barcode found? Take the photo again, closer and sharp, with the whole
  barcode in the picture.

The decoder (ZXing, about 1 MB) is shipped with the integration and loaded from
your Home Assistant on the first scan. Phones whose browser has its own barcode
reader (e.g. Chrome on Android) use that first. Live scanning with the camera
picture comes later.

If the card does not show up after an update, reload the page or clear the
app cache. You can check that the file loads by opening
`http://<your-home-assistant>:8123/dishcart_static/dishcart-card.js`.

## Bring! mirror

1. Set up the official [Bring!](https://www.home-assistant.io/integrations/bring/)
   integration. Each Bring! list becomes a to-do entity, e.g. `todo.einkaufsliste`.
2. Open *Settings → Devices & services → Dishcart → Configure* and choose that
   list under **Bring! list**.
3. Choose how to join both lists the first time: **merge** (keep everything,
   add up quantities) or **replace** (the open items become those of Bring!).

From then on, changes go both ways. Quantity and note appear as the item
description in Bring! ("1,5 l, lactose-free"). Known limits:

- Changes made in the Bring! app arrive when the Bring! integration polls,
  at most about 90 seconds later.
- Bring!'s own item details and its categories are not available in Home
  Assistant; Dishcart uses its own categories.
- If Bring! is unreachable, Dishcart keeps the changes and sends them later.
  Switch off **Bring! sync** to pause the mirror.
- Any other to-do list that can add, change and remove items works too.

## Alexa inbox

Alexa cannot write to other shopping lists, so Dishcart reads the Alexa
shopping list and moves new items over.

1. Set up the official
   [Alexa Devices](https://www.home-assistant.io/integrations/alexa_devices/)
   integration (Amazon two-step verification with an authenticator app is
   required). The Alexa shopping list becomes a to-do entity.
2. Choose it under **Alexa shopping list (inbox)** in the Dishcart options.

Say "Alexa, add milk to my shopping list": a moment later "Milk" is on the
Dishcart list (and in Bring!), and the Alexa list is empty again.

A quantity at the start or end of the entry is read as the item's quantity:
"cucumbers 2 pieces", "2 cucumbers", "milk 1 liter" and "500 g flour" become
"Cucumbers" with 2 pc (twice), "Milk" with 1 l and "Flour" with 500 g. Units
are recognised by the names and spellings in the unit list (*Settings* in the
card). A number without a unit counts pieces.

Alexa often writes spoken numbers as words. These are read too (German and
English):

| Alexa writes | On the list |
|---|---|
| "Zwei Tomate", "Tomate zwei" | Tomate, 2 pc |
| "Ein Liter Milch", "einen Liter Milch" | Milch, 1 l |
| "Fünf hundert Gramm Mehl", "fünfhundert Gramm Mehl" | Mehl, 500 g |
| "ein halbes Kilo Mehl", "eineinhalb Liter Milch", "eins komma fünf Liter Milch" | 0.5 kg / 1.5 l |
| "ein viertel Liter Sahne", "dreiviertel Liter Sahne" | 0.25 l / 0.75 l |
| "ein Dutzend Eier", "halbes Dutzend Eier" | 12 / 6 pc |
| "zweimal Milch", "zwei mal Milch" | Milch, 2 pc |
| "ein paar Bananen", "etwas Petersilie" | Bananen / Petersilie, with "ein paar" / "etwas" as quantity text |

Numbers from 1 to 9999 are understood, also as compounds ("zweihundertfünfzig",
"einundzwanzig", "twenty-one"). Number words inside a name stay
("Dreikornbrot", "Four Seasons pizza"). If nothing looks like a quantity, the
whole entry stays the name.

## Entities

Dishcart adds one sensor, on the service device **Dishcart**
(*Settings → Devices & services → Dishcart*).

| Entity | State |
|---|---|
| `sensor.dishcart_open_items` (German system language: `sensor.dishcart_offene_artikel`) | Number of items on the Dishcart list that are not checked off yet. |

The sensor counts the Dishcart list itself, not the Bring! copy, and changes
the moment the list changes. It has no unit, so a tile simply shows the
number. The entity ID is made once from the system language when Dishcart is
set up; you can rename it like any other entity.

Example: a tile on a dashboard.

```yaml
type: tile
entity: sensor.dishcart_open_items
```

Example: a reminder when you arrive at a shop while something is still open.

```yaml
triggers:
  - trigger: zone
    entity_id: person.example
    zone: zone.example_shop
    event: enter
conditions:
  - condition: numeric_state
    entity_id: sensor.dishcart_open_items
    above: 0
actions:
  - action: notify.notify
    data:
      message: "{{ states('sensor.dishcart_open_items') }} items on the list."
```

## Actions

Dishcart offers two actions for automations and scripts.

### `dishcart.add_dish_to_list`

Puts the ingredients of a dish on the shopping list, like **Add to list** in
the dish view: every ingredient except small amounts (such as 1 tbsp) and
ingredients marked "as needed", with the amounts scaled to the portions.

| Field | Required | Description |
|---|---|---|
| `dish` | yes | Name or ID of the dish. Upper and lower case and extra spaces do not matter. If two dishes have the same name, the action fails; use the ID or rename one. |
| `portions` | no | 1–99. Without it, the dish's own portions are used. |
| `include_small_amounts` | no | `true` also adds small amounts, with the usual purchase amount. Default `false`. |
| `include_optional` | no | `true` also adds ingredients marked "as needed". Default `false`. |

With `response_variable` the action returns the dish, the portions and for
every ingredient whether it was `added`, `merged`, `reopened` or
`already_on_list`.

Example: every Friday at 16:00, put the pizza ingredients for four on the list.

```yaml
triggers:
  - trigger: time
    at: "16:00:00"
conditions:
  - condition: time
    weekday: fri
actions:
  - action: dishcart.add_dish_to_list
    data:
      dish: Example pizza
      portions: 4
```

Example: a script that asks for the dish and tells you what was added.

```yaml
sequence:
  - action: dishcart.add_dish_to_list
    data:
      dish: "{{ dish }}"
    response_variable: result
  - action: persistent_notification.create
    data:
      message: >-
        {{ result['items'] | map(attribute='name') | join(', ') }}
        for {{ result.dish }} are on the list.
fields:
  dish:
    selector:
      text:
```

### `dishcart.get_list`

Returns the open items in the order of the card: by store category, then by
name. It has no fields and changes nothing. Use `response_variable` to read
the answer:

| Key | Content |
|---|---|
| `count` | Number of open items |
| `text` | The whole list as text, ready to send as a message. Empty when there is nothing to buy. |
| `open_items` | One entry per item with `name`, `quantity` (as text, "1.5 l"), `note` and `category`. `quantity` and `note` are `null` when the item has none. |

The text looks like this:

```text
🥖 Bread & bakery
• Rolls (6 pc)

🧀 Dairy & cheese
• Milk (1.5 l, lactose-free)
• Yoghurt
```

Example: keep the current list as a notification on a phone, so it can be read
in a shop without a connection. The message is sent when the number of open
items has changed and then stays the same for two minutes. Because of the `tag`,
each message replaces the previous one. A changed amount alone does not send
a new message.

```yaml
triggers:
  - trigger: state
    entity_id: sensor.dishcart_open_items
    for: "00:02:00"
actions:
  - action: dishcart.get_list
    response_variable: shopping
  - action: notify.mobile_app_example_phone
    data:
      title: "Shopping list ({{ shopping.count }})"
      message: "{{ shopping.text or 'Nothing to buy.' }}"
      data:
        tag: dishcart-list
        alert_once: true                # Android: no sound for updates
        push:
          interruption-level: passive   # iPhone: no sound
```

The phone needs a connection when the message is sent, but not to read it.
Phones may cut off the text of a very long list.

## Privacy

Dishcart sends no telemetry and talks to no server of its own. All data stays
in your Home Assistant configuration folder and is part of every backup.

The only exception is the product lookup after a barcode scan: the card (your
phone or browser, not Home Assistant) asks
[OpenFoodFacts](https://world.openfoodfacts.org) for the product name and sends
**only the barcode number**, without cookies. Switch it off under
*Settings → Devices & services → Dishcart → Configure →
Look up product names (OpenFoodFacts)*. Remembered barcodes and typing names
keep working. Until the card knows the setting, it does not ask OpenFoodFacts.

**Image links**: if you paste an image link for a dish, the phone or browser
that shows the dish loads the picture from that address (without sending the
page address as referrer). Home Assistant itself downloads nothing. Uploaded
photos are only shown to signed-in users.

Licences of the code bundled into the card are listed in
`custom_components/dishcart/frontend/THIRD_PARTY_LICENSES.txt`.

## How data is updated

- Changes in the card are saved at once and shown on every open card
  immediately.
- Changes from Bring! and Alexa arrive when those integrations update their
  to-do lists (Bring!: every 90 seconds, Alexa Devices: on its own schedule).
  Dishcart reacts to these updates; it does not poll.
- Changes for Bring! that could not be sent (Bring! offline) are kept and
  retried, first after 30 seconds and then less often (at most every
  10 minutes).

## Known limitations

- Bring!'s own item details (e.g. "1.5 %") and categories are not available in
  Home Assistant; Dishcart writes quantity and note into the item description
  and uses its own categories.
- Items are matched with Bring! by name. Two items with the same name in one
  list are one item for Dishcart.
- Singular and plural are matched for common foods and household items
  (English and German), at the end of a name: "red onion" and "red onions", not
  "onion, red" and "onions, red". An item that comes from Bring! is compared by
  its exact name.
- Quantities from Alexa are read only at the start or end of an entry and only
  with units from the unit list (see [Alexa inbox](#alexa-inbox)).
- Barcodes are read from a photo; live scanning with the camera picture is not
  available yet.
- Uploaded photos are not part of a Dishcart backup file (they are part of
  the Home Assistant backup).
- The card cannot raise the screen brightness for customer cards (browsers and
  the Companion apps do not allow it); turn it up by hand if the scanner does
  not read the screen. Most scanners read phone screens, but not every till
  does.
- Timers of the cooking view ring only while the view is open and the phone is
  not locked. Sound follows the phone's volume and silent mode; iPhones do not
  vibrate in the browser. Keeping the screen on needs HTTPS.
- A leading number is always read as quantity: "4 cheese pizza" becomes
  "cheese pizza", 4. Type such names with the number later, or correct the
  quantity in the sheet.

## Troubleshooting

- **The card is missing ("Custom element doesn't exist") or the sidebar page
  stays empty**: reload the page or clear the browser or Companion app cache
  (on a phone: close the app completely). Check that
  `http://<your-home-assistant>:8123/dishcart_static/dishcart-card.js` opens.
- **No *Dishcart* in the sidebar**: check the option *Show in sidebar*. Each
  user can also hide sidebar entries in their profile.
- **A repair says the mirrored list or the Alexa list was not found**: the
  to-do entity was removed or renamed. Choose the list again in the options.
- **Bring! does not update**: check that the Bring! integration works and the
  option *Bring! sync* is on. The download under *Dishcart → ⋮ → Download
  diagnostics* shows pending changes (without item names).
- **No barcode found**: take the photo closer and sharp, with the whole barcode
  in the picture and without strong reflections.
- **Debug log**: add this to `configuration.yaml` and restart, or use
  *Enable debug logging* on the Dishcart entry:

  ```yaml
  logger:
    logs:
      custom_components.dishcart: debug
  ```

  The log never contains list contents above debug level.

## Removal

1. *Settings → Devices & services → Dishcart → ⋮ → Delete*. This **deletes all
   Dishcart data**: the list, dishes, customer cards, categories, units,
   remembered barcodes and the folder `/config/dishcart` with the dish
   photos. The sidebar entry disappears too. Make a backup first if you may want it back.
   Bring! and the Alexa list are not changed.
2. Remove the files: in HACS, *Dishcart → ⋮ → Remove*, or delete
   `/config/custom_components/dishcart`. Then restart Home Assistant. Removing
   only the files keeps the data in `/config/.storage/dishcart`.

## Feedback

Bug reports and ideas are welcome as
[issues](https://github.com/INF0RCUS/ha-dishcart/issues).

## Kurz auf Deutsch

Dishcart bringt Gerichte, Zutatenauswahl und eine nach Kategorien sortierte
Einkaufsliste in Home Assistant. Dazu kommen Barcode-Scan, Abgleich mit Bring!
in beide Richtungen und die Alexa-Einkaufsliste als Eingang (auch „Zwei
Tomaten“ oder „ein Liter Milch“ werden richtig gelesen).

- **Gerichte**: öffnen, Portionen wählen, Zutaten auswählen, auf die Liste
  setzen. Kleine Mengen (EL, TL, Prise) sind nicht vorausgewählt und kommen
  mit der gemerkten Kaufmenge auf die Liste. Verklickt? *Rückgängig* nimmt
  alles wieder herunter.
- **Einkaufsmodus**: der Einkaufswagen neben dem Titel zeigt die Liste im
  Vollbild mit großen Zeilen zum Abhaken, auch bei schlechtem Empfang.
  alles wieder herunter. Neue Gerichte gehen schnell mit *Als Text einfügen*:
  Zutatenliste aus einem Rezept kopieren, einfügen, prüfen, speichern.
- **Kochen**: Zubereitung zum Gericht eintragen, dann zeigt *Kochen* Zutaten
  und Schritte groß im Vollbild. Zeiten im Text („20 Minuten“) werden zu
  Timern.
- **Mehrere Artikel**: „Milch, 6 Eier, 1,5 kg Kartoffeln“ auf einmal
  eintippen oder eine Liste einfügen, prüfen, hinzufügen.
- **Kundenkarten**: per Foto oder Nummer anlegen und an der Kasse im Vollbild
  mit Barcode zeigen.
- **Sicherung**: Gerichte, Kategorien und Karten exportieren und importieren.
- **Automationen**: Aktion `dishcart.add_dish_to_list`.
- **Sensor**: `sensor.dishcart_offene_artikel` (bei englischer Systemsprache
  `sensor.dishcart_open_items`) zählt die offenen Artikel der Dishcart-Liste,
  z. B. für eine Kachel auf dem Dashboard.

Installation über HACS als benutzerdefiniertes Repository oder manuell,
Einrichtung unter *Einstellungen → Geräte & Dienste → Dishcart*. Danach steht
Dishcart als eigene Seite in der Seitenleiste; die Karte „Dishcart“ gibt es
zusätzlich für Dashboards. Die Oberfläche ist auf Deutsch, wenn Home Assistant
auf Deutsch eingestellt ist.

## Disclaimer

Dishcart is not an official product of Home Assistant / Nabu Casa, Bring! Labs
or Amazon. Names are used only to describe compatibility.

## License

[MIT](LICENSE)
