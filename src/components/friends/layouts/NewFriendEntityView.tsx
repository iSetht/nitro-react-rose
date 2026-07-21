/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NewFriendEntityViewSlot = "bubble" | "bubble_button_accept" | "bubble_button_close" | "bubble_caption" | "bubble_click_region_reject" | "bubble_icon" | "bubble_link_reject" | "bubble_message" | "bubble_title" | "canvas" | "frame" | "header" | "icons" | "label" | "name" | "pieces" | "region_profile";

export interface NewFriendEntityViewProps
{
    className?: string;
    slots?: Partial<Record<NewFriendEntityViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewFriendEntityViewSlot, boolean>>;
    captions?: Partial<Record<NewFriendEntityViewSlot, string>>;
    itemListOrder?: Partial<Record<NewFriendEntityViewSlot, NewFriendEntityViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_friend_entity",
    "width": 127,
    "height": 36,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "101",
                "width": "127",
                "height": "36",
                "params": "1",
                "style": "6",
                "name": "frame",
                "color": "0x075b986",
                "clipping": "false",
                "treshold": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "117",
                        "y": "-13",
                        "width": "0",
                        "height": "25",
                        "params": "262224",
                        "style": "0",
                        "name": "icons",
                        "clipping": "false"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "2",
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
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "itemlist_vertical",
                    "attributes": {
                        "x": "3",
                        "y": "7",
                        "width": "121",
                        "height": "35",
                        "params": "2192",
                        "style": "0",
                        "name": "pieces",
                        "height_min": "30"
                    },
                    "variables": [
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
                            "id": "0.1.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "119",
                                "height": "35",
                                "params": "145",
                                "style": "0",
                                "name": "header",
                                "color": "0x00",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "33",
                                        "y": "2",
                                        "width": "86",
                                        "height": "18",
                                        "params": "16",
                                        "style": "0",
                                        "name": "name",
                                        "tags": "label"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "u_bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "mouse_wheel_enabled",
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
                                    "id": "0.1.0.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "33",
                                        "height": "35",
                                        "params": "145",
                                        "style": "0",
                                        "name": "region_profile",
                                        "color": "0x00",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.1.0.1.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "-11",
                                                "y": "-25",
                                                "width": "50",
                                                "height": "70",
                                                "params": "16",
                                                "style": "0"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.1.0.1.0.0",
                                                    "type": "bitmap",
                                                    "attributes": {
                                                        "x": "19",
                                                        "y": "29",
                                                        "width": "10",
                                                        "height": "10",
                                                        "params": "3932160",
                                                        "style": "0",
                                                        "name": "canvas"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.2",
                    "type": "bubble",
                    "attributes": {
                        "x": "-6",
                        "y": "-113",
                        "width": "139",
                        "height": "120",
                        "params": "1",
                        "style": "0",
                        "name": "bubble",
                        "color": "0x09dbf5a"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "text",
                            "attributes": {
                                "x": "5",
                                "y": "4",
                                "width": "93",
                                "height": "30",
                                "params": "8388752",
                                "style": "0",
                                "name": "bubble_title",
                                "caption": "%24%7Bfriendbar.game_invite.title%7D"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "center",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_style",
                                    "value": "u_bold",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "word_wrap",
                                    "value": "true",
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
                            "id": "0.2.1",
                            "type": "text",
                            "attributes": {
                                "x": "5",
                                "y": "32",
                                "width": "110",
                                "height": "4",
                                "params": "8388752",
                                "style": "0",
                                "name": "bubble_message"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "center",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_style",
                                    "value": "u_bold",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "word_wrap",
                                    "value": "true",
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
                            "id": "0.2.2",
                            "type": "closebutton",
                            "attributes": {
                                "x": "101",
                                "y": "3",
                                "width": "19",
                                "height": "20",
                                "params": "81",
                                "style": "3",
                                "name": "bubble_button_close",
                                "background": "true",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.3",
                            "type": "container_button",
                            "attributes": {
                                "x": "13",
                                "y": "46",
                                "width": "96",
                                "height": "27",
                                "params": "394449",
                                "style": "3",
                                "name": "bubble_button_accept",
                                "width_max": "110"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.3.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "7",
                                        "y": "6",
                                        "width": "17",
                                        "height": "16",
                                        "params": "16",
                                        "style": "8",
                                        "name": "bubble_icon",
                                        "color": "0x0a900"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.2.3.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "16",
                                        "y": "4",
                                        "width": "71",
                                        "height": "17",
                                        "params": "16",
                                        "style": "0",
                                        "name": "bubble_caption",
                                        "caption": "%24%7Bfriendbar.request.accept%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "button_shiny_bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "mouse_wheel_enabled",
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
                            "id": "0.2.4",
                            "type": "region",
                            "attributes": {
                                "x": "2",
                                "y": "79",
                                "width": "118",
                                "height": "15",
                                "params": "1233",
                                "style": "1",
                                "name": "bubble_click_region_reject",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.4.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "119",
                                        "height": "15",
                                        "params": "4194320",
                                        "style": "1",
                                        "name": "bubble_link_reject",
                                        "caption": "%24%7Bfriendbar.request.decline%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "u_small",
                                            "type": "String"
                                        },
                                        {
                                            "key": "mouse_wheel_enabled",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "underline",
                                            "value": "true",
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

export const NewFriendEntityView: FC<NewFriendEntityViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-friend-entity-view ${ className }` }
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
