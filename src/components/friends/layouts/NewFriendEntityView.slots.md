# NewFriendEntityView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `bubble` | `bubble` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_button_accept` | `container_button` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_button_close` | `closebutton` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_caption` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_click_region_reject` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_icon` | `icon` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_link_reject` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_message` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubble_title` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `canvas` | `bitmap` | Pass rendered runtime content through `slots`. |
| `frame` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `header` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `icons` | `itemlist_horizontal` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `label` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `name` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `pieces` | `itemlist_vertical` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `region_profile` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
