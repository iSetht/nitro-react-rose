# ChatinputWindowNewView slot mapping

| Slot | XML node type | Wiring |
| --- | --- | --- |
| `#icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `block_text` | `text` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `bubblecont` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_bubble` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_input` | `input` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chat_input_container` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `chatstyles_menu` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `FIT:chatInputField` | `input` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `helpbutton` | `closebutton` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `helpbutton_show_hover_region` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `input_border` | `border` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `master_container` | `container` | Pass replacement content through `slots`, or handle actions with `onAction`. |
| `style_bg` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `style_icon` | `static_bitmap` | Pass rendered runtime content through `slots`. |
| `styles` | `region` | Pass replacement content through `slots`, or handle actions with `onAction`. |

Tabs report through `onTabChange(contextName, tabName)`. Captions default to `LocalizeText` and can be overridden with `resolveCaption`.
