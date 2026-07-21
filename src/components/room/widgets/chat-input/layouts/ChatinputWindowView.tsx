/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ChatinputWindowViewSlot = "block_text" | "bubblecont" | "chat_bubble" | "chat_input" | "chat_input_container" | "chatstyles_menu" | "dropdown_icon_container" | "FIT:chatInputField" | "FIT:chatSayButton" | "helpbutton" | "helpbutton_show_hover_region" | "input_border" | "master_container" | "preview_bitmap" | "send_button" | "send_button_text" | "styles";

export interface ChatinputWindowViewProps
{
    className?: string;
    slots?: Partial<Record<ChatinputWindowViewSlot, ReactNode>>;
    visibility?: Partial<Record<ChatinputWindowViewSlot, boolean>>;
    captions?: Partial<Record<ChatinputWindowViewSlot, string>>;
    itemListOrder?: Partial<Record<ChatinputWindowViewSlot, ChatinputWindowViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "chatinput_window",
    "width": 1280,
    "height": 1024,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "1280",
                "height": "1024",
                "params": "16",
                "style": "0",
                "name": "master_container",
                "width_min": "90"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "18",
                        "y": "669",
                        "width": "733",
                        "height": "117",
                        "params": "1049600",
                        "style": "0",
                        "name": "bubblecont",
                        "tags": "chat_bubble",
                        "width_min": "90"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "itemlist_horizontal",
                            "attributes": {
                                "x": "124",
                                "y": "60",
                                "width": "484",
                                "height": "57",
                                "params": "4194512",
                                "style": "100",
                                "name": "chat_input_container"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "7",
                                    "type": "int"
                                },
                                {
                                    "key": "scale_to_fit_items",
                                    "value": "true",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "resize_on_item_update",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "83",
                                        "height": "38",
                                        "params": "17",
                                        "style": "8",
                                        "name": "styles"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "7",
                                                "y": "2",
                                                "width": "55",
                                                "height": "34",
                                                "params": "16",
                                                "style": "100",
                                                "name": "preview_bitmap"
                                            },
                                            "variables": [
                                                {
                                                    "key": "handle_bitmap_disposing",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "fit_size_to_contents",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.0.0.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "63",
                                                "y": "3",
                                                "width": "18",
                                                "height": "33",
                                                "params": "16",
                                                "style": "100",
                                                "name": "dropdown_icon_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.1.0",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "2",
                                                        "y": "14",
                                                        "width": "10",
                                                        "height": "5",
                                                        "params": "16",
                                                        "style": "7",
                                                        "color": "0x00"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "border",
                                    "attributes": {
                                        "x": "90",
                                        "y": "0",
                                        "width": "340",
                                        "height": "38",
                                        "params": "16",
                                        "style": "8",
                                        "name": "input_border"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.1.0",
                                            "type": "region",
                                            "attributes": {
                                                "x": "1",
                                                "y": "0",
                                                "width": "340",
                                                "height": "37",
                                                "params": "17",
                                                "style": "3",
                                                "name": "helpbutton_show_hover_region",
                                                "treshold": "0"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.0.1.1",
                                            "type": "input",
                                            "attributes": {
                                                "x": "10",
                                                "y": "7",
                                                "width": "326",
                                                "height": "24",
                                                "params": "1",
                                                "style": "0",
                                                "name": "chat_input",
                                                "caption": "${widgets.chatinput.default}",
                                                "clipping": "false",
                                                "treshold": "0",
                                                "tags": "FIT%3AchatInputField"
                                            },
                                            "variables": [
                                                {
                                                    "key": "always_show_selection",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "antialias_type",
                                                    "value": "advanced",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_face",
                                                    "value": "Ubuntu",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "17",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "max_chars",
                                                    "value": "100",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "sharpness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "thickness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "kerning",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "spacing",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "leading",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "focus_capturer",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.0.1.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "10",
                                                "y": "9",
                                                "width": "325",
                                                "height": "23",
                                                "params": "16",
                                                "style": "0",
                                                "name": "block_text",
                                                "caption": "%24%7Bchat.input.alert.flood%7D",
                                                "visible": "false",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "antialias_type",
                                                    "value": "advanced",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_face",
                                                    "value": "Ubuntu",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "14",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "grid_fit_type",
                                                    "value": "subpixel",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xff0000",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "sharpness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "thickness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "bold",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "kerning",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "spacing",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "leading",
                                                    "value": "0",
                                                    "type": "Number"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.0.1.3",
                                            "type": "closebutton",
                                            "attributes": {
                                                "x": "313",
                                                "y": "9",
                                                "width": "22",
                                                "height": "21",
                                                "params": "17",
                                                "style": "4",
                                                "name": "helpbutton",
                                                "background": "true",
                                                "treshold": "0"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.2",
                                    "type": "container_button",
                                    "attributes": {
                                        "x": "437",
                                        "y": "0",
                                        "width": "47",
                                        "height": "38",
                                        "params": "12582929",
                                        "style": "4",
                                        "name": "send_button",
                                        "tags": "FIT%3AchatSayButton"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.2.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "20",
                                                "y": "6",
                                                "width": "8",
                                                "height": "24",
                                                "params": "12582928",
                                                "style": "0",
                                                "name": "send_button_text",
                                                "caption": "."
                                            },
                                            "variables": [
                                                {
                                                    "key": "antialias_type",
                                                    "value": "advanced",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_face",
                                                    "value": "Ubuntu",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "18",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "sharpness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "thickness",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "bold",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "kerning",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "spacing",
                                                    "value": "0",
                                                    "type": "Number"
                                                },
                                                {
                                                    "key": "leading",
                                                    "value": "0",
                                                    "type": "Number"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "2",
                        "y": "661",
                        "width": "160",
                        "height": "105",
                        "params": "1180672",
                        "style": "0",
                        "name": "chatstyles_menu"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ChatinputWindowView: FC<ChatinputWindowViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-chatinput-window-view ${ className }` }
        slots={ slots }
        visibility={ visibility }
        captions={ captions }
        itemListOrder={ itemListOrder }
        initialActiveTabs={ initialActiveTabs }
        resolveCaption={ resolveCaption }
        onAction={ onAction }
        onTabChange={ onTabChange }
        onClose={ onClose } />;
};
