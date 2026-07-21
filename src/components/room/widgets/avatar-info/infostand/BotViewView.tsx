/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type BotViewViewSlot = "avatar_image" | "badge_0" | "badge_1" | "badge_2" | "badge_3" | "badge_4" | "badge_group" | "close" | "grey_bg" | "handitem_spacer" | "handitem_txt" | "image_and_badges_container" | "images_spacer" | "info_border" | "infostand_element_list" | "motto_container" | "motto_spacer" | "motto_text" | "name_text";

export interface BotViewViewProps
{
    className?: string;
    slots?: Partial<Record<BotViewViewSlot, ReactNode>>;
    visibility?: Partial<Record<BotViewViewSlot, boolean>>;
    captions?: Partial<Record<BotViewViewSlot, string>>;
    itemListOrder?: Partial<Record<BotViewViewSlot, BotViewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "bot_view",
    "width": 1036,
    "height": 400,
    "nodes": [
        {
            "id": "0",
            "type": "itemlist_vertical",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "1036",
                "height": "400",
                "params": "16",
                "style": "0"
            },
            "variables": [
                {
                    "key": "spacing",
                    "value": "10",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "190",
                        "height": "350",
                        "params": "17",
                        "style": "1",
                        "name": "info_border"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "closebutton",
                            "attributes": {
                                "x": "168",
                                "y": "6",
                                "width": "18",
                                "height": "16",
                                "params": "17",
                                "style": "1",
                                "background": "true",
                                "treshold": "0",
                                "tags": "close"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "10",
                                "y": "10",
                                "width": "170",
                                "height": "330",
                                "params": "16",
                                "style": "0",
                                "name": "infostand_element_list",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "3",
                                    "type": "int"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "4",
                                        "height": "4",
                                        "params": "146",
                                        "style": "0",
                                        "name": "name_text",
                                        "color": "0x03d3d3d",
                                        "background": "true"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_face",
                                            "value": "Volter Bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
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
                                    "id": "0.0.1.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "7",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "images_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "-16",
                                        "y": "11",
                                        "width": "193",
                                        "height": "132",
                                        "params": "16",
                                        "style": "0",
                                        "name": "image_and_badges_container",
                                        "color": "0x06d6d6d",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.2.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "16",
                                                "y": "0",
                                                "width": "67",
                                                "height": "130",
                                                "params": "16",
                                                "style": "0",
                                                "name": "grey_bg",
                                                "color": "0x0666666"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.2.0.0",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "16",
                                                        "y": "23",
                                                        "width": "34",
                                                        "height": "84",
                                                        "params": "3282",
                                                        "style": "0",
                                                        "name": "avatar_image"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "avatar_image",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "avatar_image:cropped",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "avatar_image:direction",
                                                            "value": "southwest",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.1.2.1",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "1",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_0",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.2",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "131",
                                                "y": "1",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_group",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:type",
                                                    "value": "group",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.3",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "44",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_1",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.4",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "131",
                                                "y": "44",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_2",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.5",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "87",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_3",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.6",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "131",
                                                "y": "87",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge_4",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "146",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "motto_spacer",
                                        "color": "0xffff333333",
                                        "background": "true",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.4",
                                    "type": "border",
                                    "attributes": {
                                        "x": "0",
                                        "y": "150",
                                        "width": "170",
                                        "height": "57",
                                        "params": "17",
                                        "style": "0",
                                        "name": "motto_container",
                                        "color": "0x0666666",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.4.0",
                                            "type": "input",
                                            "attributes": {
                                                "x": "5",
                                                "y": "2",
                                                "width": "160",
                                                "height": "53",
                                                "params": "1",
                                                "style": "0",
                                                "name": "motto_text"
                                            },
                                            "variables": [
                                                {
                                                    "key": "always_show_selection",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xffffff",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "6",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "max_chars",
                                                    "value": "38",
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
                                                    "key": "word_wrap",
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
                                },
                                {
                                    "id": "0.0.1.5",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "210",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.6",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "214",
                                        "width": "170",
                                        "height": "17",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_txt",
                                        "caption": "%24%7Binfostand.text.handitem%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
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
                                            "key": "word_wrap",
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
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const BotViewView: FC<BotViewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-bot-view-view ${ className }` }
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
