/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type AvatarMenuWidgetViewSlot = "#icon" | "action" | "actions" | "ambassador" | "ambassador_alert" | "ambassador_kick" | "ambassador_mute_10min" | "ambassador_mute_15min" | "ambassador_mute_18hour" | "ambassador_mute_2min" | "ambassador_mute_36hour" | "ambassador_mute_60min" | "ambassador_mute_72hour" | "ambassador_unmute" | "arrow_left" | "arrow_right" | "ban_day" | "ban_hour" | "ban_with_duration" | "blow" | "border" | "button" | "buttons" | "change_bot_name" | "dance" | "donate_to_all" | "donate_to_user" | "dress_up" | "friend" | "give_rights" | "grid" | "icon" | "ignore" | "kick" | "label" | "link_template" | "minimize" | "moderate" | "mute" | "mute_10min" | "mute_2min" | "mute_5min" | "name" | "no_relationship" | "nux_again" | "nux_next_day" | "nux_proceed_1" | "nux_restart" | "nux_take_tour" | "open_profile" | "pass_handitem" | "perform" | "perm_ban" | "pick" | "profile_link" | "random_walk" | "relationship" | "relationship_bobba" | "relationship_grid" | "relationship_heart" | "relationship_smile" | "relationship_status" | "remove_rights" | "replenish_respect" | "report" | "respect" | "setup_chat" | "trade" | "unignore" | "whisper" | "wired_inspect";

export interface AvatarMenuWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<AvatarMenuWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<AvatarMenuWidgetViewSlot, boolean>>;
    captions?: Partial<Record<AvatarMenuWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<AvatarMenuWidgetViewSlot, AvatarMenuWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "avatar_menu_widget",
    "width": 151,
    "height": 1462,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "-530",
                "width": "151",
                "height": "1462",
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
                    "value": "4",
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
                        "width": "143",
                        "height": "1458",
                        "params": "12583056",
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
                                "y": "7",
                                "width": "143",
                                "height": "16",
                                "params": "145",
                                "style": "0",
                                "name": "profile_link",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "31",
                                        "y": "0",
                                        "width": "80",
                                        "height": "16",
                                        "params": "208",
                                        "style": "0",
                                        "name": "name",
                                        "caption": "my_name_here"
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
                                    "id": "0.0.0.1",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "5",
                                        "y": "1",
                                        "width": "16",
                                        "height": "14",
                                        "params": "16",
                                        "style": "100",
                                        "name": "relationship_status"
                                    },
                                    "variables": [
                                        {
                                            "key": "stretched_x",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "stretched_y",
                                            "value": "false",
                                            "type": "Boolean"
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
                                "width": "139",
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
                                "width": "139",
                                "height": "1402",
                                "params": "8519824",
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
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "open_profile",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.open_profile%7D"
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
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "friend",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.friend%7D"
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
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "trade",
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
                                                "width": "143",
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
                                                    "id": "0.0.2.2.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.trade%7D"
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
                                    "id": "0.0.2.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "81",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "whisper",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.whisper%7D"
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
                                        "y": "108",
                                        "width": "137",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.respect%7D"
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
                                        "y": "135",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "replenish_respect",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.replenish_respect%7D"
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
                                                    "id": "0.0.2.5.0.1",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "110",
                                                        "y": "10",
                                                        "width": "15",
                                                        "height": "15",
                                                        "params": "16",
                                                        "style": "3",
                                                        "treshold": "0",
                                                        "tags": "%23icon"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarMenuWidgetView:0",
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
                                        "y": "162",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "blow",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "infostand.button.blow"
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
                                        "y": "189",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "perform",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.perform%7D"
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
                                                    "id": "0.0.2.7.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.8",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "216",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "relationship",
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
                                                "width": "143",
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
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.relationship%7D"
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
                                                    "id": "0.0.2.8.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.9",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "243",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "kick",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.9.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.9.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.kick%7D"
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
                                                            "value": "0xff8133",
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
                                        "y": "270",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "mute",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.10.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.10.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute%7D"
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
                                                            "value": "0xff8133",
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
                                                    "id": "0.0.2.10.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.11",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "297",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "mute_2min",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.11.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.11.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_2min%7D"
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
                                                            "value": "0xff8133",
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
                                        "y": "324",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "mute_5min",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.12.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.12.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_5min%7D"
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
                                                            "value": "0xff8133",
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
                                        "y": "351",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "mute_10min",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.13.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.13.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_10min%7D"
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
                                                            "value": "0xff8133",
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
                                        "y": "378",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ban_with_duration",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.14.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.14.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.ban%7D"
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
                                                            "value": "0xff8133",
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
                                                    "id": "0.0.2.14.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.15",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "405",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ban_hour",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.15.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.15.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.ban_hour%7D"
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
                                                            "value": "0xff8133",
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
                                        "y": "432",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ban_day",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.16.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.16.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.ban_day%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.17",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "459",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "perm_ban",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.17.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.17.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.perm_ban%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.18",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "486",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "give_rights",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.18.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.18.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.giverights%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.19",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "513",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "remove_rights",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.19.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.removerights%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.20",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "540",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "unignore",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.20.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.20.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.unignore%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.21",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "567",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ignore",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.21.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.21.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.ignore%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.22",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "594",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "report",
                                        "color": "0x00",
                                        "tags": "moderate"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.22.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "moderate"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.22.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.report%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.23",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "621",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "moderate",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.23.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.23.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.moderate%7D"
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
                                                    "id": "0.0.2.23.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.24",
                                    "type": "itemgrid_vertical",
                                    "attributes": {
                                        "x": "1",
                                        "y": "648",
                                        "width": "137",
                                        "height": "25",
                                        "params": "144",
                                        "style": "0",
                                        "name": "relationship_grid",
                                        "tags": "grid"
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
                                        }
                                    ],
                                    "children": [
                                        {
                                            "id": "0.0.2.24.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "45",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "relationship_heart"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.24.0.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "49",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.24.0.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "49",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "3",
                                                                "caption": "1"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarMenuWidgetView:1",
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
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.24.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "45",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "relationship_smile"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.24.1.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "49",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.24.1.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "49",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "2"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarMenuWidgetView:2",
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
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.24.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "45",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "relationship_bobba"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.24.2.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "49",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.24.2.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "49",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "3"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarMenuWidgetView:3",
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
                                    "id": "0.0.2.25",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "674",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "no_relationship",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.25.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.25.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.clear_relationship%7D"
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
                                    "id": "0.0.2.26",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "701",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "actions",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.26.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.26.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.actions%7D"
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
                                                    "id": "0.0.2.26.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "4",
                                                        "name": "icon",
                                                        "tags": "arrow_left"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.27",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "728",
                                        "width": "137",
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
                                            "id": "0.0.2.27.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.27.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.pass_hand_item%7D"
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
                                    "id": "0.0.2.28",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "755",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "change_bot_name",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.28.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.28.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.change_bot_name%7D"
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
                                },
                                {
                                    "id": "0.0.2.29",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "782",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dress_up",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.29.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.29.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.dress_up%7D"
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
                                    "id": "0.0.2.30",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "809",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "setup_chat",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.30.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.30.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.setup_chat%7D"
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
                                    "id": "0.0.2.31",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "836",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "random_walk",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.31.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.31.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.random_walk%7D"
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
                                    "id": "0.0.2.32",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "863",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.32.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.32.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.dance%7D"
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
                                    "id": "0.0.2.33",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "890",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "pick",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.33.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.33.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.pick_up%7D"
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
                                    "id": "0.0.2.34",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "971",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "nux_proceed_1",
                                        "color": "0x00",
                                        "visible": "false",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.34.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.34.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.nux.proceed%7D"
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
                                    "id": "0.0.2.35",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "917",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "nux_take_tour",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.35.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.35.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.nux.take.tour%7D"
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
                                    "id": "0.0.2.36",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "944",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "nux_again",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.36.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.36.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.nux.again%7D"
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
                                    "id": "0.0.2.37",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "971",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "nux_restart",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.37.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.37.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "NUX%20RESTART"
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
                                    "id": "0.0.2.38",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "998",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "nux_next_day",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.38.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.38.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "NUX%20NEXT%20DAY"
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
                                    "id": "0.0.2.39",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "971",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "link_template",
                                        "color": "0x00",
                                        "visible": "false",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.39.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.39.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "PH"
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
                                    "id": "0.0.2.40",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1025",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.40.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.40.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.ambassador%7D"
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
                                                    "id": "0.0.2.40.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "80",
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
                                    "id": "0.0.2.41",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1052",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_alert",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.41.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.41.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.ambassador.alert%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.42",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1079",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_kick",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.42.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.42.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.kick%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.43",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1106",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_2min",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.43.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.43.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_2min%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.44",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1133",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_10min",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.44.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.44.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_10min%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.45",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1160",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_15min",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.45.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.45.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_15min%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.46",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1187",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_60min",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.46.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.46.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_60min%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.47",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1214",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_18hour",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.47.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.47.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_18hour%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.48",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1241",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_36hour",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.48.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.48.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_36hour%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.49",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1268",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_mute_72hour",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.49.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.49.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.mute_72hour%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.50",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1295",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "ambassador_unmute",
                                        "color": "0x00",
                                        "tags": "ambassador"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.50.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "ambassador"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.50.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.unmute%7D"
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
                                                            "value": "0xff8133",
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
                                    "id": "0.0.2.51",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1322",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "donate_to_all",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.51.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.51.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.dta%7D"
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
                                },
                                {
                                    "id": "0.0.2.52",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1349",
                                        "width": "137",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "donate_to_user",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.52.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.52.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.dtu%7D"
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
                                },
                                {
                                    "id": "0.0.2.53",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "1376",
                                        "width": "137",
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
                                            "id": "0.0.2.53.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "143",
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
                                                    "id": "0.0.2.53.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "137",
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
                                "x": "3",
                                "y": "1429",
                                "width": "136",
                                "height": "18",
                                "params": "1169",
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
                                        "x": "62",
                                        "y": "7",
                                        "width": "12",
                                        "height": "11",
                                        "params": "208",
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

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:AvatarMenuWidgetView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAAjElEQVR4AWPAAv7jxATA/5ez7+DEIHm8GhuVK3BhuAE4NR7xWgNmfzrzGESD+TfTj4EwmgGYGmEKYBjM/93zB4cBmM6F8BE0SBPIABAbp2Zk54IwjA/TBGUTthndALihmJox/YwVn63ej1MzLEBAinBpxGszsgEwDNNIVHTBnY/AmBopSWGUp22KchUANwnGkFkjvDQAAAAASUVORK5CYII=",
        "clove-export:AvatarMenuWidgetView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAACJRm//g8//OjoAAAC/YpuvIkD/aWmrlxrDAAAAAnRSTlMAZtJCCVUAAABcSURBVHheNc2xCYAwFEXRJy6gjQN8sBcFJ3gQ6xBNK0KcIMEFHNz8BG91ugu0iwZgvbUpI+xhL/B05lC4Lb4VJBWzJ43NuMbIJGeG+MdWjEkqxP6QgqEsOqDpNXyRpxk/7shycgAAAABJRU5ErkJggg==",
        "clove-export:AvatarMenuWidgetView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAAAAAACJfgD/6gD//Mv/8RS/rwC7pRufXrniAAAAAnRSTlMAZtJCCVUAAABeSURBVHheJc2xCoAgFEbhP+gBamq/YjrnCwQF7YLQLCSOUUN7g8+d93ambztAu3IAtoebGURGcIXgBTrvhxFEL1jGkoqquK0OVp2MSFkwlfQ6hiNSP2qMQRYd0PQcPhPaG6PQI69nAAAAAElFTkSuQmCC",
        "clove-export:AvatarMenuWidgetView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAFVBMVEX///8AAAAAAAAAAACJiYn///+/v7+grqRDAAAAA3RSTlMAZgDJ0Qj/AAAAU0lEQVR4XlXKsQ2AMAwF0d/QQ0MNM9jJAmQApGBqJEP2HwH/UHHVKw4YjAE4G9sJkdzhZrUjxZI7pCbiIDRwJ3tMr8Dm7uWHIqIfImJubATWiS0vPh8cTSsEjw4AAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("AvatarMenuWidgetView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const AvatarMenuWidgetView: FC<AvatarMenuWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-avatar-menu-widget-view ${ className }` }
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
