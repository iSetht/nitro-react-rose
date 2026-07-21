/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ContextMenuWidgetViewSlot = "action" | "arrow_right" | "border" | "breed" | "button" | "buttons" | "buy_saddle" | "compost" | "dismount" | "give_light" | "give_water" | "harvest" | "icon" | "label" | "minimize" | "more" | "mount" | "name" | "pass_handitem" | "pick_up" | "profile_link" | "respect" | "revive" | "saddle_off" | "toggle_breeding_permission" | "toggle_breeding_permission_checkbox" | "toggle_riding_permission" | "toggle_riding_permission_checkbox" | "train" | "treat" | "wired_inspect";

export interface ContextMenuWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<ContextMenuWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<ContextMenuWidgetViewSlot, boolean>>;
    captions?: Partial<Record<ContextMenuWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<ContextMenuWidgetViewSlot, ContextMenuWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "context_menu_widget",
    "width": 115,
    "height": 600,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "115",
                "height": "600",
                "params": "1048865",
                "style": "0",
                "color": "0x06e6b67",
                "treshold": "0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "8",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "4",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "107",
                        "height": "590",
                        "params": "12582928",
                        "style": "0",
                        "name": "border",
                        "color": "0x06e6b67"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "-1",
                                "width": "107",
                                "height": "28",
                                "params": "1",
                                "style": "0",
                                "name": "profile_link",
                                "treshold": "0",
                                "height_max": "28"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "107",
                                        "height": "28",
                                        "params": "3280",
                                        "style": "0",
                                        "name": "name",
                                        "caption": "Incarnatus%20Hairbullis",
                                        "height_max": "28"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_size",
                                            "value": "11",
                                            "type": "uint"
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
                                            "key": "multiline",
                                            "value": "true",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "word_wrap",
                                            "value": "true",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "max_lines",
                                            "value": "2",
                                            "type": "int"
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
                            "id": "0.0.1",
                            "type": "background",
                            "attributes": {
                                "x": "2",
                                "y": "27",
                                "width": "103",
                                "height": "1",
                                "params": "144",
                                "style": "0",
                                "color": "0xffff000000",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "2",
                                "y": "28",
                                "width": "103",
                                "height": "540",
                                "params": "8519888",
                                "style": "0",
                                "name": "buttons"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "1",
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
                                    "id": "0.0.2.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "buy_saddle",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.0.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.0.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.buy_saddle%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "27",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "mount",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.1.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.1.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mount%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "54",
                                        "width": "101",
                                        "height": "40",
                                        "params": "144",
                                        "style": "3",
                                        "name": "toggle_riding_permission",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.2.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "46",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.2.0.0",
                                                    "type": "checkbox",
                                                    "attributes": {
                                                        "x": "9",
                                                        "y": "17",
                                                        "width": "20",
                                                        "height": "20",
                                                        "params": "17",
                                                        "style": "1",
                                                        "name": "toggle_riding_permission_checkbox"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.2.2.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "26",
                                                        "y": "3",
                                                        "width": "78",
                                                        "height": "40",
                                                        "params": "3088",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.toggle_riding_permission%7D",
                                                        "width_max": "78",
                                                        "height_max": "46"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "multiline",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "word_wrap",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "max_lines",
                                                            "value": "3",
                                                            "type": "int"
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
                                },
                                {
                                    "id": "0.0.2.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "95",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dismount",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.3.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.3.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.dismount%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "122",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "respect",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.4.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.4.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.petrespect%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.5",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "149",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "treat",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.5.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.5.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.pettreat%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.6",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "176",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "pass_handitem",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.6.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.6.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.give_handitem_to_pet%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.7",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "203",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "train",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.7.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.7.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.train%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.8",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "230",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "pick_up",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.8.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.8.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.pickup%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.9",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "257",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "saddle_off",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.9.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.9.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.saddleoff%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.10",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "284",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "give_water",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.10.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.10.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.givewater%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.11",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "311",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "give_light",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.11.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.11.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.givelight%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.12",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "338",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "breed",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.12.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.12.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.breed%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.13",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "365",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "harvest",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.13.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.13.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.harvest%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.14",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "392",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "revive",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.14.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.14.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.revive%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.15",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "419",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "compost",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.15.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.15.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.compost%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.16",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "446",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "more",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.16.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.16.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.more%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                                    "id": "0.0.2.16.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "92",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "5",
                                                        "name": "icon",
                                                        "tags": "arrow_right"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.17",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "473",
                                        "width": "101",
                                        "height": "40",
                                        "params": "144",
                                        "style": "3",
                                        "name": "toggle_breeding_permission",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.17.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "46",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.17.0.0",
                                                    "type": "checkbox",
                                                    "attributes": {
                                                        "x": "9",
                                                        "y": "17",
                                                        "width": "20",
                                                        "height": "20",
                                                        "params": "17",
                                                        "style": "1",
                                                        "name": "toggle_breeding_permission_checkbox"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.2.17.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "26",
                                                        "y": "0",
                                                        "width": "78",
                                                        "height": "46",
                                                        "params": "3088",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.toggle_breeding_permission%7D",
                                                        "width_max": "78",
                                                        "height_max": "46"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "multiline",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "word_wrap",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "max_lines",
                                                            "value": "3",
                                                            "type": "int"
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
                                },
                                {
                                    "id": "0.0.2.18",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "514",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "wired_inspect",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.18.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.18.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.wired_inspect%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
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
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "id": "0.0.3",
                            "type": "region",
                            "attributes": {
                                "x": "4",
                                "y": "567",
                                "width": "100",
                                "height": "19",
                                "params": "1041",
                                "style": "0",
                                "name": "minimize",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.3.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "45",
                                        "y": "7",
                                        "width": "13",
                                        "height": "10",
                                        "params": "16",
                                        "style": "7",
                                        "name": "icon"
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ContextMenuWidgetView: FC<ContextMenuWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-context-menu-widget-view ${ className }` }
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
