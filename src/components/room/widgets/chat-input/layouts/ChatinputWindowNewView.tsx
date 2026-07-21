/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type ChatinputWindowNewViewSlot = "#icon" | "block_text" | "bubblecont" | "chat_bubble" | "chat_input" | "chat_input_container" | "chatstyles_menu" | "FIT:chatInputField" | "helpbutton" | "helpbutton_show_hover_region" | "input_border" | "master_container" | "style_bg" | "style_icon" | "styles";

export interface ChatinputWindowNewViewProps
{
    className?: string;
    slots?: Partial<Record<ChatinputWindowNewViewSlot, ReactNode>>;
    visibility?: Partial<Record<ChatinputWindowNewViewSlot, boolean>>;
    captions?: Partial<Record<ChatinputWindowNewViewSlot, string>>;
    itemListOrder?: Partial<Record<ChatinputWindowNewViewSlot, ChatinputWindowNewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "chatinput_window_new",
    "width": 471,
    "height": 100,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "471",
                "height": "100",
                "params": "16",
                "style": "3",
                "name": "master_container",
                "width_min": "90"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "471",
                        "height": "100",
                        "params": "1048592",
                        "style": "3",
                        "name": "bubblecont",
                        "tags": "chat_bubble",
                        "width_min": "90"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "closebutton",
                            "attributes": {
                                "x": "455",
                                "y": "68",
                                "width": "20",
                                "height": "25",
                                "params": "1",
                                "style": "4",
                                "name": "helpbutton",
                                "background": "true",
                                "treshold": "0",
                                "height_min": "25",
                                "height_max": "25"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "60",
                                "width": "451",
                                "height": "57",
                                "params": "16",
                                "style": "3",
                                "name": "chat_input_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "51",
                                        "y": "0",
                                        "width": "400",
                                        "height": "38",
                                        "params": "0",
                                        "style": "8",
                                        "name": "input_border",
                                        "color": "0x0e5e5e5"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.0.0",
                                            "type": "region",
                                            "attributes": {
                                                "x": "1",
                                                "y": "-1",
                                                "width": "401",
                                                "height": "37",
                                                "params": "1",
                                                "style": "3",
                                                "name": "helpbutton_show_hover_region",
                                                "treshold": "0"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.0.1",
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
                                            "id": "0.0.1.0.2",
                                            "type": "input",
                                            "attributes": {
                                                "x": "10",
                                                "y": "7",
                                                "width": "326",
                                                "height": "24",
                                                "params": "1",
                                                "style": "0",
                                                "name": "chat_input",
                                                "caption": "%24%7Bwidgets.chatinput.default%7D",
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
                                                    "key": "text_color",
                                                    "value": "0x777777",
                                                    "type": "hex"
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "60",
                                        "height": "39",
                                        "params": "1",
                                        "style": "3",
                                        "name": "styles",
                                        "clipping": "false",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.1.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "57",
                                                "height": "38",
                                                "params": "16",
                                                "style": "3",
                                                "name": "style_bg",
                                                "clipping": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ChatinputWindowNewView:0",
                                                    "type": "String"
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
                                            "id": "0.0.1.1.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "25",
                                                "y": "10",
                                                "width": "17",
                                                "height": "19",
                                                "params": "16",
                                                "style": "100",
                                                "name": "style_icon",
                                                "clipping": "false",
                                                "tags": "%23icon"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ChatinputWindowNewView:1",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "pivot_point",
                                                    "value": "center",
                                                    "type": "String"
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
                                                    "key": "etching_color",
                                                    "value": "0x48000000",
                                                    "type": "hex"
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
                                            "id": "0.0.1.1.2",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "10",
                                                "y": "17",
                                                "width": "10",
                                                "height": "5",
                                                "params": "0",
                                                "style": "7",
                                                "dynamic_style": "brightness_and_shadow_under",
                                                "color": "0x04c4c4c"
                                            },
                                            "variables": [],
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
                        "y": "-6",
                        "width": "160",
                        "height": "60",
                        "params": "1179648",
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

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:ChatinputWindowNewView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADkAAAAmBAMAAACMti74AAAAElBMVEX///+ysrIAAAChoaFmZmbl5eW+iF7uAAAAAXRSTlMAQObYZgAAAGNJREFUeF7t1MENgCAMRuGGDRrxXrpBwwLEMAL7z6Le5ckA/Nfv2LyKSPLZ7EVSd52tSZpjFklF6/fiUS8HqdYF3aodNLKB6iWg2Ui1k8ZooPXspDH2fZdL+a2MC+W6+TMQ2w0ZyLM/0b9S7gAAAABJRU5ErkJggg==",
        "clove-export:ChatinputWindowNewView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAATCAMAAABBexbDAAAAZlBMVEX///8AAADQegDFOZoAAAArZInQegD/1oVhy/8dQlcqZIj+uAAqZInFOZr9wOX/1oY/ExP/uAAmcppiy///4an/zAArZYn/14Zhyv/+1e6T4P/+twAlcprWSan/4ql8OQD/zQD/4qogk1ECAAAABHRSTlMAAAAAs5NmmgAAAJtJREFUeF510EeOwzAMhlFJIdXl3tJn7n/JkBQMO4t8ywf6h2BFaTilWaB7ct2VKiBSpK7hdjkIvkdEIDyGYQg3DqEpJHHJuAS/bX4cAeCiAGOMAVn8VmdzxJyDp0ZfJSDCqfpgO//Ns/1/TdNk69k9pT5Z13JVEvXunWP7dWMJkl1X1zrZkXH+EjijOGMUkfwbI7LfaZIjrQlEPhULCmXBzcSpAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("ChatinputWindowNewView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ChatinputWindowNewView: FC<ChatinputWindowNewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-chatinput-window-new-view ${ className }` }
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
