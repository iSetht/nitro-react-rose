/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type MeMenuNewViewViewSlot = "buttons" | "clothes" | "clothes_icon_color" | "clothes_icon_grey" | "collectibles" | "collectibles_icon_color" | "collectibles_icon_grey" | "field_text" | "forums" | "forums_icon_color" | "forums_icon_grey" | "guide" | "guide_icon_color" | "guide_icon_grey" | "minimail" | "minimail_icon_color" | "minimail_icon_grey" | "profile" | "profile_icon_color" | "profile_icon_grey" | "rooms" | "rooms_icon_color" | "rooms_icon_grey" | "spacer" | "talents" | "talents_icon_color" | "talents_icon_grey";

export interface MeMenuNewViewViewProps
{
    className?: string;
    slots?: Partial<Record<MeMenuNewViewViewSlot, ReactNode>>;
    visibility?: Partial<Record<MeMenuNewViewViewSlot, boolean>>;
    captions?: Partial<Record<MeMenuNewViewViewSlot, string>>;
    itemListOrder?: Partial<Record<MeMenuNewViewViewSlot, MeMenuNewViewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "me_menu_new_view",
    "width": 546,
    "height": 53,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "546",
                "height": "53",
                "params": "147457",
                "style": "6",
                "name": "buttons",
                "color": "0x03b3933"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "546",
                        "height": "53",
                        "params": "147472",
                        "style": "3"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "boxsizer",
                            "attributes": {
                                "x": "3",
                                "y": "3",
                                "width": "543",
                                "height": "50",
                                "params": "147472",
                                "style": "3"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "8",
                                    "type": "int"
                                },
                                {
                                    "key": "padding_horizontal",
                                    "value": "12",
                                    "type": "int"
                                },
                                {
                                    "key": "padding_vertical",
                                    "value": "2",
                                    "type": "int"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "region",
                                    "attributes": {
                                        "x": "12",
                                        "y": "2",
                                        "width": "50",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "guide",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "guide_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:0",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "pivot_point",
                                                    "value": "top center",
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
                                        },
                                        {
                                            "id": "0.0.0.0.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.guide%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.0.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "guide_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:1",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "pivot_point",
                                                    "value": "top center",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "70",
                                        "y": "2",
                                        "width": "50",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "talents",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.1.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "talents_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:2",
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
                                        },
                                        {
                                            "id": "0.0.0.1.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.talents%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.1.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "talents_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:3",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.2",
                                    "type": "region",
                                    "attributes": {
                                        "x": "128",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "minimail",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.2.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "minimail_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:4",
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
                                        },
                                        {
                                            "id": "0.0.0.2.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.minimail%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.2.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "minimail_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:5",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.3",
                                    "type": "region",
                                    "attributes": {
                                        "x": "196",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "profile",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.3.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "profile_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:6",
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
                                        },
                                        {
                                            "id": "0.0.0.3.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.profile%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.3.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "profile_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:7",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.4",
                                    "type": "region",
                                    "attributes": {
                                        "x": "264",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "rooms",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.4.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "rooms_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:8",
                                                    "type": "String"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.0.4.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.myrooms%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.4.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "rooms_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:9",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.5",
                                    "type": "region",
                                    "attributes": {
                                        "x": "332",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "clothes",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.5.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "clothes_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:10",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "pivot_point",
                                                    "value": "top center",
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
                                        },
                                        {
                                            "id": "0.0.0.5.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.editavatar%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.5.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "clothes_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:11",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "pivot_point",
                                                    "value": "top center",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.6",
                                    "type": "region",
                                    "attributes": {
                                        "x": "400",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "forums",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.6.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "forums_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:12",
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
                                        },
                                        {
                                            "id": "0.0.0.6.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.memenu.forums%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.6.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "forums_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:13",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.7",
                                    "type": "region",
                                    "attributes": {
                                        "x": "468",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "collectibles",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.7.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "collectibles_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:14",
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
                                        },
                                        {
                                            "id": "0.0.0.7.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "6",
                                                "y": "32",
                                                "width": "49",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bmemenu.collectibles%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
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
                                            "id": "0.0.0.7.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "collectibles_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:MeMenuNewViewView:15",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.8",
                                    "type": "container",
                                    "attributes": {
                                        "x": "536",
                                        "y": "2",
                                        "width": "7",
                                        "height": "30",
                                        "params": "16",
                                        "style": "3",
                                        "name": "spacer"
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
        "clove-export:MeMenuNewViewView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAJFBMVEX///8AAAC7u7v////cV1fKAADt7e2Eg4NuExP4ewD9/2gAAAA1nL2iAAAAAnRSTlMAAHaTzTgAAACySURBVHhefc6xCsIwFAXQ7m9xd4vQ7gbyBenk2oDQLYEubl0yOAsFvyC/0KmCVeH9nH0i9HbJHTIcwr2v+Ie52IQOx2kD72CuCKSCUfjlpZdcAJiHYVO7T+OYHgAkAB3ELiXHq1AXTDAdQOyVqiJAWWrtfQ74F5yRDjydpCMLH2etu+dgFmgRGmtrALoJnPHSoLXxWdBLBGBVdhFOzxWY50agbpl3UhDVkr6SN04CDJmKL5F/VjKlAbnIAAAAAElFTkSuQmCC",
        "clove-export:MeMenuNewViewView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAJFBMVEX///8AAAC7u7v////cV1fKAADt7e2Eg4NuExP4ewD9/2gAAAA1nL2iAAAAAnRSTlMAAHaTzTgAAACySURBVHhefc6xCsIwFAXQ7m9xd4vQ7gbyBenk2oDQLYEubl0yOAsFvyC/0KmCVeH9nH0i9HbJHTIcwr2v+Ie52IQOx2kD72CuCKSCUfjlpZdcAJiHYVO7T+OYHgAkAB3ELiXHq1AXTDAdQOyVqiJAWWrtfQ74F5yRDjydpCMLH2etu+dgFmgRGmtrALoJnPHSoLXxWdBLBGBVdhFOzxWY50agbpl3UhDVkr6SN04CDJmKL5F/VjKlAbnIAAAAAElFTkSuQmCC",
        "clove-export:MeMenuNewViewView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAALVBMVEUAAADxdwAAAAC0jWX/qACYb0X/zAAzAAA2Njb/AACgTwDYawD///+KioqtICB+pqOnAAAAAXRSTlMAQObYZgAAAPlJREFUeF5l0aFuAzEMBuAob+AoKhhK3DtUaFUbTRSNjDU6qbRSdWCDQ8Wl5dPIwGBhaV+h4yXDe43ZaxrddWb59P+OoqgyWt1M48agn+L4jPtPHJ69TQAD4TMDuBqYrAOwmBroVwYx1Yi2vZkSYQBzhTCle6LmCj6ZTJtXWoTS8dCSwLy5AAJw4/3nr8OiI3BDgDsmKjV7Fti8fciSuxen9AFipt3X91YSB9khsDyds4C7vKSlh9OZ5l5uKUC7LV8bCnBHYGELaLBtXubOJ6MKQGy7DidrhtKxEREeV07ViE08HKgRIXAVtAjg/28YyjGq8czqgtvP/gXvkTm9Yd7eEgAAAABJRU5ErkJggg==",
        "clove-export:MeMenuNewViewView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAALVBMVEUAAADxdwAAAAC0jWX/qACYb0X/zAAzAAA2Njb/AACgTwDYawD///+KioqtICB+pqOnAAAAAXRSTlMAQObYZgAAAPlJREFUeF5l0aFuAzEMBuAob+AoKhhK3DtUaFUbTRSNjDU6qbRSdWCDQ8Wl5dPIwGBhaV+h4yXDe43ZaxrddWb59P+OoqgyWt1M48agn+L4jPtPHJ69TQAD4TMDuBqYrAOwmBroVwYx1Yi2vZkSYQBzhTCle6LmCj6ZTJtXWoTS8dCSwLy5AAJw4/3nr8OiI3BDgDsmKjV7Fti8fciSuxen9AFipt3X91YSB9khsDyds4C7vKSlh9OZ5l5uKUC7LV8bCnBHYGELaLBtXubOJ6MKQGy7DidrhtKxEREeV07ViE08HKgRIXAVtAjg/28YyjGq8czqgtvP/gXvkTm9Yd7eEgAAAABJRU5ErkJggg==",
        "clove-export:MeMenuNewViewView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAGFBMVEX///8AAADv6uL///+/tqXh18Z+dGTp4ta4SfRAAAAAAXRSTlMAQObYZgAAAKBJREFUeF6F0UEKwjAQheHxBqYGXccbiKDrQqUXMNmLhK7F0nd9n9EOGRT6lh//rEaWt3Jma2mOZkGavdkfcBacNCYJPGlr8IRrlYQLIVaJj29gokEBJhoUYKJBAU18nCGVJGSFoSR+miFhZBJ65C8MABMPTAUYAKNzPcCEwIDrOjITQjpD98yEO6qdgmwZVMlNNjA7yM7CQ3xn1v4+anEvFT1hW2KIZH4AAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAGFBMVEX///8AAADv6uL///+/tqXh18Z+dGTp4ta4SfRAAAAAAXRSTlMAQObYZgAAAKBJREFUeF6F0UEKwjAQheHxBqYGXccbiKDrQqUXMNmLhK7F0nd9n9EOGRT6lh//rEaWt3Jma2mOZkGavdkfcBacNCYJPGlr8IRrlYQLIVaJj29gokEBJhoUYKJBAU18nCGVJGSFoSR+miFhZBJ65C8MABMPTAUYAKNzPcCEwIDrOjITQjpD98yEO6qdgmwZVMlNNjA7yM7CQ3xn1v4+anEvFT1hW2KIZH4AAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAALVBMVEX///8AAADp6eHPz8c7z73///8AnY84d5pCi7IAdGneRTcAAADp6eEAj4IAtKRO0Rx0AAAAA3RSTlMAAAD6dsTeAAABCUlEQVR4XlXPsWrDMBDHYe99lI43OuMRKIFunroaQQlo7ZAXKHTNEgJ+gE4tceSGc2/J6DyGEISDe4ZGqS3b/0Xi44dA2QPN9p0177Ntsp+3+4iaeHx+9EAlSvMPdN8WEYXisuPlNrfbGavt7fYSAYBfSww2waUrgwvlk8BQ5NuK6qXfj0VVsXgrkMCuPZJKX8A5v7JH5T0ksBFkKG5j54ITbdMbgVlZ1n0BsCBVVjkAQITFZdFppVV84jwAX09KE/glVeG2B4AcmYjrVSpqFFXx2I6grDwBVlwJPmsPAMyINS5PY+E8lhg4ATmjGgxNCvWoqQAY4BD/0hZFwc5YNYaPRdFljzTb1x9r0jQodEiAkgAAAABJRU5ErkJggg==",
        "clove-export:MeMenuNewViewView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAALVBMVEX///8AAADp6eHPz8c7z73///8AnY84d5pCi7IAdGneRTcAAADp6eEAj4IAtKRO0Rx0AAAAA3RSTlMAAAD6dsTeAAABCUlEQVR4XlXPsWrDMBDHYe99lI43OuMRKIFunroaQQlo7ZAXKHTNEgJ+gE4tceSGc2/J6DyGEISDe4ZGqS3b/0Xi44dA2QPN9p0177Ntsp+3+4iaeHx+9EAlSvMPdN8WEYXisuPlNrfbGavt7fYSAYBfSww2waUrgwvlk8BQ5NuK6qXfj0VVsXgrkMCuPZJKX8A5v7JH5T0ksBFkKG5j54ITbdMbgVlZ1n0BsCBVVjkAQITFZdFppVV84jwAX09KE/glVeG2B4AcmYjrVSpqFFXx2I6grDwBVlwJPmsPAMyINS5PY+E8lhg4ATmjGgxNCvWoqQAY4BD/0hZFwc5YNYaPRdFljzTb1x9r0jQodEiAkgAAAABJRU5ErkJggg==",
        "clove-export:MeMenuNewViewView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAMFBMVEX///8AAAD4rwD//AD42ACEOAD7vYuCPxDSdD63XSchz/SlZwD/z04PYXIYmLP/566GlDyMAAAAAXRSTlMAQObYZgAAAPRJREFUeF5dz8FRhTAQx+GkAxbBN6O+cQQsAFgLMJIChNeAFzx48iJnbrRgC7TAyXsuFkAJrwbc7CQTfHv7fRP+Mwh3EkD8uzjLon3LvK4f9h0jJBUEiPPnFF7CRzJHnT024SPAhq/0/YYFXwnc0H+i6p7qtil74B5GLDqsT0U59JGQ/TCNqFqt6MX3F8H7ROA2PByShg8cjIcRThpfYQYP05JovJnn+drBYq6UhdXBYsxPRbA6oGZY1zODbZMqPP4Cw4dtu3G8M7ARbPwisbBs/C9WGG65WXgUuL2kFd5TB6FR20FoIxJ78RBEX4BIqwuQbvMPX6hniFibcvIAAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:9": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAMFBMVEX///8AAAD4rwD//AD42ACEOAD7vYuCPxDSdD63XSchz/SlZwD/z04PYXIYmLP/566GlDyMAAAAAXRSTlMAQObYZgAAAPRJREFUeF5dz8FRhTAQx+GkAxbBN6O+cQQsAFgLMJIChNeAFzx48iJnbrRgC7TAyXsuFkAJrwbc7CQTfHv7fRP+Mwh3EkD8uzjLon3LvK4f9h0jJBUEiPPnFF7CRzJHnT024SPAhq/0/YYFXwnc0H+i6p7qtil74B5GLDqsT0U59JGQ/TCNqFqt6MX3F8H7ROA2PByShg8cjIcRThpfYQYP05JovJnn+drBYq6UhdXBYsxPRbA6oGZY1zODbZMqPP4Cw4dtu3G8M7ARbPwisbBs/C9WGG65WXgUuL2kFd5TB6FR20FoIxJ78RBEX4BIqwuQbvMPX6hniFibcvIAAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:10": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAKlBMVEUAAAAAAAAASFMAcoMAkqgAuNQ/MhdGRkZcPiFiYmKBgYGXWje0hWrtwYpUMriRAAAAAXRSTlMAQObYZgAAAM1JREFUeF6F0MFNxDAUBNC4A4+TCEGWi+0GnDEFEP8KgBTAjWtOW8tuA3umBAqhF1CMI2eRYG7zNPqH36xR0M0u6vOj2QeDvpJrUAMAVHB47+YnVnIPoLfPugAON6dT73woPZwvx2PnfMoT5W4vACY6yWDCebHoHNuoy8DgdZICrb9b8NZ5SW1YB/QAMIkk6AyjzLP4b/g5SVprnWzQPiQySg0vpOxh3EOU/yH8DebXwjJDihkU8yLFx/IvGK59+6ixJHPfQKTqjQKA0r8Asic4Bva7FNMAAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:11": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeBAMAAAC/JAEaAAAAKlBMVEUAAAAAAAAASFMAcoMAkqgAuNQ/MhdGRkZcPiFiYmKBgYGXWje0hWrtwYpUMriRAAAAAXRSTlMAQObYZgAAAM1JREFUeF6F0MFNxDAUBNC4A4+TCEGWi+0GnDEFEP8KgBTAjWtOW8tuA3umBAqhF1CMI2eRYG7zNPqH36xR0M0u6vOj2QeDvpJrUAMAVHB47+YnVnIPoLfPugAON6dT73woPZwvx2PnfMoT5W4vACY6yWDCebHoHNuoy8DgdZICrb9b8NZ5SW1YB/QAMIkk6AyjzLP4b/g5SVprnWzQPiQySg0vpOxh3EOU/yH8DebXwjJDihkU8yLFx/IvGK59+6ixJHPfQKTqjQKA0r8Asic4Bva7FNMAAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:12": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAYAAABNChwpAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAm9JREFUeNpi/P//PwMjI+N/hoEBjIxA4r9F+SwGLhEJutr87c0LhhOdaQwsIA7IcpAAPcCyc3PBdIpbNZhmYhhgAI6CAXeAXWrpgFh+aHY3JA2AwL3ty8H0J2UzBgM1ZYZCLxOG/m1n4PSFW3epajnIDhBgwSYJsiweamE8lS1GB3AHKHlGDlwaABVGr149Agu8e/eOQUhICIUGAWQxagAxMTlQAYjpAHKBuLg8Cv/ly4dEOQAjDTx79oxkyw0NLRkYSjIZGBysIQIHjoIddP78cQy1UlJSuKMAZDkHBwfDBwlNoi23FOSAWI4N9ExnOP7+B5wr8OI6w48fP8COgIUARkkIsnzPlG4wG50mBKwr88EYGVTP2QXG4mH2DOx5GfgTISgEfigYkhT88BAABr+1pQlY7OjxM+BoQA8BEOB4cB5/CGDzObEhALIYbDmOEABhqocAPBS2LEEV9InB8D3VQgBkITK2fnuDga97HQoGiaGro0oIIMc5LMuB4hpbCGBTB8qaZIcASpYDGQjCIAASA1mIbjkWdeAyA1tdgAxcckqx0uhZDpzw2iciBGEWEVKHBMjLBbBgRWejAyLUYYQAqLQiJgTQsxu+rElUdQwrp8HFMTCrUARA8Q9KmOi+BoqhV1IshCoLbACUzZDBJ1NxDItA2fByUBWKsC5QTFxYHuwIWO3LQkp1CzL0qLAGwycsWQ7ZQpBFYIeVBmEmSqgjQFmfJAfA4xNbzQcUA8nxIasD5Qi0KADnBDQxkhok6I0OjKixh/j408F1eNWtX7+SISAgDNEgAVkOKpkIAViwUQPAPQxNlf8HAoM8BBBgAOVKd621fiLVAAAAAElFTkSuQmCC",
        "clove-export:MeMenuNewViewView:13": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAYAAABNChwpAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAm9JREFUeNpi/P//PwMjI+N/hoEBjIxA4r9F+SwGLhEJutr87c0LhhOdaQwsIA7IcpAAPcCyc3PBdIpbNZhmYhhgAI6CAXeAXWrpgFh+aHY3JA2AwL3ty8H0J2UzBgM1ZYZCLxOG/m1n4PSFW3epajnIDhBgwSYJsiweamE8lS1GB3AHKHlGDlwaABVGr149Agu8e/eOQUhICIUGAWQxagAxMTlQAYjpAHKBuLg8Cv/ly4dEOQAjDTx79oxkyw0NLRkYSjIZGBysIQIHjoIddP78cQy1UlJSuKMAZDkHBwfDBwlNoi23FOSAWI4N9ExnOP7+B5wr8OI6w48fP8COgIUARkkIsnzPlG4wG50mBKwr88EYGVTP2QXG4mH2DOx5GfgTISgEfigYkhT88BAABr+1pQlY7OjxM+BoQA8BEOB4cB5/CGDzObEhALIYbDmOEABhqocAPBS2LEEV9InB8D3VQgBkITK2fnuDga97HQoGiaGro0oIIMc5LMuB4hpbCGBTB8qaZIcASpYDGQjCIAASA1mIbjkWdeAyA1tdgAxcckqx0uhZDpzw2iciBGEWEVKHBMjLBbBgRWejAyLUYYQAqLQiJgTQsxu+rElUdQwrp8HFMTCrUARA8Q9KmOi+BoqhV1IshCoLbACUzZDBJ1NxDItA2fByUBWKsC5QTFxYHuwIWO3LQkp1CzL0qLAGwycsWQ7ZQpBFYIeVBmEmSqgjQFmfJAfA4xNbzQcUA8nxIasD5Qi0KADnBDQxkhok6I0OjKixh/j408F1eNWtX7+SISAgDNEgAVkOKpkIAViwUQPAPQxNlf8HAoM8BBBgAOVKd621fiLVAAAAAElFTkSuQmCC",
        "clove-export:MeMenuNewViewView:14": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAYAAABNChwpAAACw0lEQVRIibWWz2vTYBjHv5mWTpha5o8WD07bUrOIWNzYLoZOBKEHPXhYGSj+A/Uk7DAELyJ4qBeHVxkOSkU87LLLQEMnOHUjosYqNdqLrJNJkQ4qw74eYpq8+flmrV8Ib96+z48PT548DUcIga6Twwn4SamoxM9G4OOcn82Hj18AALtZEuoBlYpKSlMZX8hcUaJ8vIA8AZSKSkj1CrjkPBVkckZy9Xl8xwB082cG8NLnMiCXjWRpUUJKDB7HFUCpqIQsaPdkAeAu0c9eLmeQFiVEh4B6TdunRMnT36kKfW7JqwV9Mw8A6OxNig4B+49qq1VO/k4NTFXAbLD4Csia7q+X7EnqNXo1K3kDuJ8DsmNGDEsOzgYAAOYuX32jrYf7gNIUkCsaJU6LktYDZWPvFMcaA6DjUI9A4ONcrihhZFTCRtu+VgvARltzTonG2zA5YzSg2c4pTq4oUXPCsQkTF7Tyu61eyo55+1vFWSch67DZqfQKuE7Cf4+BCEci2NsfgtwKd500gSYAQPnesI1p1zlwK3Maz9frkD81sefFW+qsof4CAETi+2x++pmu8FURmRMxTMSiVPPpcpwDZqX7f9t+0xNbkzlBOfmb5VqB8bOHgGVgrbaJ24MDdoPBAdz82UTj4Uvg+C4AwOzlc9SZrolYVItXtIfxrYCXGu+q2s3XPwCA/NNnnTNHaAd1BQAAGD1IQZjFAsEEYC5nUIieAASByBeWkC8sMQME+h7Iz70GjoU8ISKnkkFCslVgJGQy+7btaas3pm/FggCsbrfpH3wg9OZjgdj5W8AI0VOAyMXhnkMEroAfxGwmHSie61tw98l7rNU2IbfCSJ/nmQM+suzlVhj3VhScWT/ABqBUVEIWr6GmbjEnZdWD6XFw2Tni+0VUU7ewsvyj5wBO6v6/oFsRQjqXwMcBgPzPS+DjEPh4J+dfoYFd03/FdrAAAAAASUVORK5CYII=",
        "clove-export:MeMenuNewViewView:15": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAYAAABNChwpAAACw0lEQVRIibWWz2vTYBjHv5mWTpha5o8WD07bUrOIWNzYLoZOBKEHPXhYGSj+A/Uk7DAELyJ4qBeHVxkOSkU87LLLQEMnOHUjosYqNdqLrJNJkQ4qw74eYpq8+flmrV8Ib96+z48PT548DUcIga6Twwn4SamoxM9G4OOcn82Hj18AALtZEuoBlYpKSlMZX8hcUaJ8vIA8AZSKSkj1CrjkPBVkckZy9Xl8xwB082cG8NLnMiCXjWRpUUJKDB7HFUCpqIQsaPdkAeAu0c9eLmeQFiVEh4B6TdunRMnT36kKfW7JqwV9Mw8A6OxNig4B+49qq1VO/k4NTFXAbLD4Csia7q+X7EnqNXo1K3kDuJ8DsmNGDEsOzgYAAOYuX32jrYf7gNIUkCsaJU6LktYDZWPvFMcaA6DjUI9A4ONcrihhZFTCRtu+VgvARltzTonG2zA5YzSg2c4pTq4oUXPCsQkTF7Tyu61eyo55+1vFWSch67DZqfQKuE7Cf4+BCEci2NsfgtwKd500gSYAQPnesI1p1zlwK3Maz9frkD81sefFW+qsof4CAETi+2x++pmu8FURmRMxTMSiVPPpcpwDZqX7f9t+0xNbkzlBOfmb5VqB8bOHgGVgrbaJ24MDdoPBAdz82UTj4Uvg+C4AwOzlc9SZrolYVItXtIfxrYCXGu+q2s3XPwCA/NNnnTNHaAd1BQAAGD1IQZjFAsEEYC5nUIieAASByBeWkC8sMQME+h7Iz70GjoU8ISKnkkFCslVgJGQy+7btaas3pm/FggCsbrfpH3wg9OZjgdj5W8AI0VOAyMXhnkMEroAfxGwmHSie61tw98l7rNU2IbfCSJ/nmQM+suzlVhj3VhScWT/ABqBUVEIWr6GmbjEnZdWD6XFw2Tni+0VUU7ewsvyj5wBO6v6/oFsRQjqXwMcBgPzPS+DjEPh4J+dfoYFd03/FdrAAAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("MeMenuNewViewView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const MeMenuNewViewView: FC<MeMenuNewViewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-me-menu-new-view-view ${ className }` }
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
