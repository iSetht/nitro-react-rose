# EntityView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `button` | `button_thick` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `frame` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `header` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icon` | `bitmap` | Pass rendered runtime content through `slots`. |
| `label` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `spacer` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `tab_content` | `itemlist` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `text` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `title` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
