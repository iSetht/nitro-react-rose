# FacebookView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `facebook` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icon` | `bitmap` | Pass rendered runtime content through `slots`. |
| `name` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
