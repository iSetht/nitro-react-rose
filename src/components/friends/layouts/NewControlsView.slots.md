# NewControlsView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `#icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `btn_chat` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `btn_visit` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `button_profile` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `controls` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
