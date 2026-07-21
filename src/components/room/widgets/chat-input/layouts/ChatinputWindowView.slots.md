# ChatinputWindowView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `block_text` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubblecont` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_bubble` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_input` | `input` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_input_container` | `itemlist_horizontal` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chatstyles_menu` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `dropdown_icon_container` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `FIT:chatInputField` | `input` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `FIT:chatSayButton` | `container_button` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `helpbutton` | `closebutton` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `helpbutton_show_hover_region` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `input_border` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `master_container` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `preview_bitmap` | `bitmap` | Pass rendered runtime content through `slots`. |
| `send_button` | `container_button` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `send_button_text` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `styles` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
