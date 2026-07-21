# StyleselectorMenuNewView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `divider` | `background` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `font_size_list` | `itemlist_horizontal` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `font_size_title` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `itemgrid` | `itemgrid_vertical` | Pass rendered runtime content through `slots`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
