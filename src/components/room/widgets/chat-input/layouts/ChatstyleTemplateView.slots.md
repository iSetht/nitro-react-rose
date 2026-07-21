# ChatstyleTemplateView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `background_color` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_preview` | `bitmap` | Pass rendered runtime content through `slots`. |
| `chatstyle_region` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
