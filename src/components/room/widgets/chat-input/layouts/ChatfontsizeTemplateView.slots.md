# ChatfontsizeTemplateView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `background_color` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chatfontsize_region` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `label` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
