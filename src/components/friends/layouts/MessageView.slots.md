# MessageView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `items` | `itemlist_vertical` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `message` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `notification` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `title` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
