# NewBarView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `#bg` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `#icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `arrow,left` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `arrow,right` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `border` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `button_left_page` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `button_right_page` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `collapse_left` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `collapse_right` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `friendtools` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `icon_1` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `icon_2` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `icon_all_friends` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `ICON_BMP,#icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `icon_find_friends` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icon_messenger` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icons_toolbar_collapse_left` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `icons_toolbar_collapse_right` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `line` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `list` | `itemlist_horizontal` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
