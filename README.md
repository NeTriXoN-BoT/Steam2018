# Steam 2018

The Steam client as it looked from 2017 to 2019, as a theme for [Millennium](https://steambrew.app).
What Steam has added since then stays in place and works. It is drawn in the old style, as if the look had never changed.

![Library with the page of a game](images/library.png)

The pictures on this page are made with test pages: the players, play times and achievements in them are made up.

## What it covers

- **Library**: narrow game list, Play box, achievements, DLC table, links and categories. VIEW buttons for details, list and grid. The small + adds columns such as last played, play time or size on disk, in the narrow list as well
- **Login**: the old login form with today's QR code beside it, list of accounts, codes, creating an account, and the small "Connecting Steam account" window while Steam signs in
- **Downloads, settings, game properties, screenshots, backups, dialogs, menus**: laid out as they were then
- **News and offers at the start of Steam, server browser, system information, About Steam** and the other windows of the menus
- **Newer windows** such as library filters, game notes, recordings and the export of clips: drawn with the old buttons, lists and menus
- **Friends and chat** as of June 2018, with links, pictures, invitations and group chats
- **Shop and community**: the narrow pages with the blue menu bar, dark menus and a matching search list
- **Wishlist, cart, charts, news, categories**: layout and colours of the old shop
- **Workshop and Community Market**: the old width and colours, search and tags at the right; pictures of an item also appear when YouTube is blocked
- **In-game overlay** (Shift+Tab): the old start screen with clock, play times and boxes, words at the bottom, the old web browser window
- **Big Picture**: dark blue and teal, with the old start page of big tiles, usable with a controller. Tick boxes, sliders, text fields, keyboard and the waiting sign of three bars as in 2018

![List view](images/list.png)
![Grid view](images/grid.png)
![Start screen of the in-game overlay](images/overlay.png)
![Search in the shop](images/shop.png)
![Start page of Big Picture](images/bigpicture.png)

## Installation

1. Install [Millennium](https://steambrew.app).
2. Copy this repository as a folder into `millennium/themes` inside the Steam folder.
3. In Steam open **Millennium > Themes**, choose **Steam 2018** and let Steam restart.

## Options

**Library opens with**: the last game, as the old client did, or today's start page.

## Good to know

- Works with every interface scaling and window size.
- Works in every language of Steam. Arabic is mirrored, as in Steam itself. The few words of the theme's own follow the old client, and are newly written for the languages it did not have.
- The picture with the Steam logo that Steam shows before anything else belongs to the program itself, a theme cannot change it. With a saved login it is all you see until the main window opens.
- If Steam changes a part the theme builds by itself, such as the start screen of the overlay, today's version of that part is shown instead.
- The menus and the search list of the shop are dark. In 2018 they were light, which dazzles with everything the shop puts there today.
- Made and tested on Windows. Nothing in it depends on Windows, and without Arial it uses Liberation Sans or Steam's own font, but it has not been tried on Linux yet.
- The theme sends nothing anywhere. It asks Steam only for what Steam shows itself.

## Plugins

These are drawn to match. None of them is needed.

Extendium, HLTB for Steam, ProtonDB, Player Count, Size on Disk, Game Renamer, Easy Restart / Reload for Steam, Taskbar Download progress

## What comes from Valve

Sizes, colours and wording follow the Steam client of June 2018 as closely as possible, and they are taken from it:

- `css/friends-2018.css`, `css/store.css`, `css/community.css` and `css/narrow.css` carry values from the style files that Steam used in 2018, where today's differ from them.
- The old wording in `js/layout.js`, `js/overlay.js` and `js/signin.js` comes from Steam's own language files.
- Pictures belonging to Valve are not included. The few that are needed are loaded from Steam's own servers.
