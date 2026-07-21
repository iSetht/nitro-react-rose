/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type UserviewTestViewSlot = "avatar_image" | "avatar_image_profile_link" | "badge_0" | "badge_1" | "badge_2" | "badge_3" | "badge_4" | "badge_group" | "badges_rank_region" | "badges_rank_spacer" | "badges_rank_text" | "bobba_others" | "bobba_randomusername" | "changemotto.image" | "close" | "generic_spacer" | "grey_bg" | "handitem_spacer" | "handitem_txt" | "heart_others" | "heart_randomusername" | "home_icon" | "image_and_badges_container" | "images_spacer" | "info_border" | "infostand_element_list" | "motto_container" | "motto_spacer" | "motto_text" | "name_text" | "profile_link" | "relationship_bobba" | "relationship_heart" | "relationship_smile" | "relationship_status_container" | "score_spacer" | "score_text" | "score_value" | "smile_others" | "smile_randomusername" | "sticker_croco";

export interface UserviewTestViewProps
{
    className?: string;
    slots?: Partial<Record<UserviewTestViewSlot, ReactNode>>;
    visibility?: Partial<Record<UserviewTestViewSlot, boolean>>;
    captions?: Partial<Record<UserviewTestViewSlot, string>>;
    itemListOrder?: Partial<Record<UserviewTestViewSlot, UserviewTestViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "userview_test",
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
                        "height": "357",
                        "params": "17",
                        "style": "1",
                        "name": "info_border"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "8",
                                "y": "11",
                                "width": "16",
                                "height": "15",
                                "params": "17",
                                "style": "0",
                                "name": "home_icon",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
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
                            "id": "0.0.3",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "10",
                                "y": "10",
                                "width": "170",
                                "height": "277",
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
                                    "id": "0.0.3.0",
                                    "type": "region",
                                    "attributes": {
                                        "x": "18",
                                        "y": "0",
                                        "width": "135",
                                        "height": "12",
                                        "params": "17",
                                        "style": "0",
                                        "name": "profile_link",
                                        "treshold": "0"
                                    },
                                    "variables": [
                                        {
                                            "key": "tool_tip_caption",
                                            "value": "${infostand.profile.link.tooltip}",
                                            "type": "String"
                                        },
                                        {
                                            "key": "tool_tip_delay",
                                            "value": "100",
                                            "type": "uint"
                                        }
                                    ],
                                    "children": [
                                        {
                                            "id": "0.0.3.0.0",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.3.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "15",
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
                                    "id": "0.0.3.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "-16",
                                        "y": "19",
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
                                            "id": "0.0.3.2.0",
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
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.2.1",
                                            "type": "region",
                                            "attributes": {
                                                "x": "17",
                                                "y": "2",
                                                "width": "66",
                                                "height": "127",
                                                "params": "17",
                                                "style": "0",
                                                "name": "avatar_image_profile_link",
                                                "treshold": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "tool_tip_caption",
                                                    "value": "${infostand.profile.link.tooltip}",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "tool_tip_delay",
                                                    "value": "100",
                                                    "type": "uint"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.3.2.1.0",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "16",
                                                        "y": "21",
                                                        "width": "34",
                                                        "height": "84",
                                                        "params": "3282",
                                                        "style": "0",
                                                        "name": "avatar_image",
                                                        "visible": "false"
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
                                            "id": "0.0.3.2.2",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "1",
                                                "width": "42",
                                                "height": "42",
                                                "params": "1",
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
                                            "id": "0.0.3.2.3",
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
                                            "id": "0.0.3.2.4",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "44",
                                                "width": "42",
                                                "height": "42",
                                                "params": "1",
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
                                            "id": "0.0.3.2.5",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "131",
                                                "y": "44",
                                                "width": "42",
                                                "height": "42",
                                                "params": "1",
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
                                            "id": "0.0.3.2.6",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "88",
                                                "y": "87",
                                                "width": "42",
                                                "height": "42",
                                                "params": "1",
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
                                            "id": "0.0.3.2.7",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "131",
                                                "y": "87",
                                                "width": "42",
                                                "height": "42",
                                                "params": "1",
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
                                    "id": "0.0.3.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "154",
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
                                    "id": "0.0.3.4",
                                    "type": "border",
                                    "attributes": {
                                        "x": "0",
                                        "y": "158",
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
                                            "id": "0.0.3.4.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "3",
                                                "y": "19",
                                                "width": "17",
                                                "height": "18",
                                                "params": "3088",
                                                "style": "0",
                                                "name": "changemotto.image"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:UserviewTestView:0",
                                                    "type": "String"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.4.1",
                                            "type": "input",
                                            "attributes": {
                                                "x": "20",
                                                "y": "2",
                                                "width": "140",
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
                                                    "key": "antialias_type",
                                                    "value": "advanced",
                                                    "type": "String"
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
                                    "id": "0.0.3.5",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "218",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "badges_rank_spacer",
                                        "color": "0xffff333333",
                                        "visible": "false",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.3.6",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "158",
                                        "width": "170",
                                        "height": "15",
                                        "params": "17",
                                        "style": "3",
                                        "name": "badges_rank_region",
                                        "visible": "false",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.6.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "15",
                                                "params": "16",
                                                "style": "0",
                                                "name": "badges_rank_text",
                                                "caption": "%24%7Binfostand.text.badges_rank%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "antialias_type",
                                                    "value": "advanced",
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
                                    "id": "0.0.3.7",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "218",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "score_spacer",
                                        "color": "0xffff333333",
                                        "visible": "false",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.3.8",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "222",
                                        "width": "170",
                                        "height": "15",
                                        "params": "16",
                                        "style": "0",
                                        "name": "score_text",
                                        "caption": "%24%7Binfostand.text.achievement_score%7D",
                                        "visible": "false"
                                    },
                                    "variables": [
                                        {
                                            "key": "antialias_type",
                                            "value": "advanced",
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
                                },
                                {
                                    "id": "0.0.3.9",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "240",
                                        "width": "170",
                                        "height": "15",
                                        "params": "16",
                                        "style": "0",
                                        "name": "score_value",
                                        "visible": "false"
                                    },
                                    "variables": [
                                        {
                                            "key": "antialias_type",
                                            "value": "advanced",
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
                                },
                                {
                                    "id": "0.0.3.10",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "218",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_spacer",
                                        "color": "0xffff333333",
                                        "visible": "false",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.3.11",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "222",
                                        "width": "170",
                                        "height": "17",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_txt",
                                        "caption": "%24%7Binfostand.text.handitem%7D",
                                        "visible": "false"
                                    },
                                    "variables": [
                                        {
                                            "key": "antialias_type",
                                            "value": "advanced",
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
                                },
                                {
                                    "id": "0.0.3.12",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "218",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "generic_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.3.13",
                                    "type": "itemlist_vertical",
                                    "attributes": {
                                        "x": "0",
                                        "y": "222",
                                        "width": "170",
                                        "height": "55",
                                        "params": "16",
                                        "style": "0",
                                        "name": "relationship_status_container"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "3",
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
                                            "id": "0.0.3.13.0",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "172",
                                                "height": "16",
                                                "params": "16",
                                                "style": "100",
                                                "name": "relationship_heart",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "scale_to_fit_items",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.3.13.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "17",
                                                        "height": "14",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:UserviewTestView:1",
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
                                                    "id": "0.0.3.13.0.1",
                                                    "type": "link",
                                                    "attributes": {
                                                        "x": "17",
                                                        "y": "0",
                                                        "width": "48",
                                                        "height": "13",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "heart_randomusername",
                                                        "caption": "user%20PH",
                                                        "treshold": "0"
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
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "bold",
                                                            "type": "String"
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
                                                            "key": "underline",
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
                                                    "id": "0.0.3.13.0.2",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "65",
                                                        "y": "0",
                                                        "width": "170",
                                                        "height": "13",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "heart_others",
                                                        "caption": "%24%7Binfostand.relstatus.heart.others%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.13.1",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "172",
                                                "height": "16",
                                                "params": "16",
                                                "style": "100",
                                                "name": "relationship_smile",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "scale_to_fit_items",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.3.13.1.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "17",
                                                        "height": "14",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:UserviewTestView:2",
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
                                                    "id": "0.0.3.13.1.1",
                                                    "type": "link",
                                                    "attributes": {
                                                        "x": "17",
                                                        "y": "0",
                                                        "width": "48",
                                                        "height": "13",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "smile_randomusername",
                                                        "caption": "user%20PH",
                                                        "treshold": "0"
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
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "bold",
                                                            "type": "String"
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
                                                            "key": "underline",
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
                                                    "id": "0.0.3.13.1.2",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "65",
                                                        "y": "0",
                                                        "width": "166",
                                                        "height": "13",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "smile_others",
                                                        "caption": "%24%7Binfostand.relstatus.smile.others%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.13.2",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "172",
                                                "height": "16",
                                                "params": "16",
                                                "style": "100",
                                                "name": "relationship_bobba",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "scale_to_fit_items",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.3.13.2.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "17",
                                                        "height": "14",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:UserviewTestView:3",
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
                                                    "id": "0.0.3.13.2.1",
                                                    "type": "link",
                                                    "attributes": {
                                                        "x": "17",
                                                        "y": "0",
                                                        "width": "48",
                                                        "height": "13",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "bobba_randomusername",
                                                        "caption": "user%20PH",
                                                        "treshold": "0"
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
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "bold",
                                                            "type": "String"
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
                                                            "key": "underline",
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
                                                    "id": "0.0.3.13.2.2",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "65",
                                                        "y": "0",
                                                        "width": "172",
                                                        "height": "13",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "bobba_others",
                                                        "caption": "%24%7Binfostand.relstatus.bobba.others%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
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
                }
            ]
        },
        {
            "id": "0.0.2",
            "type": "static_bitmap",
            "attributes": {
                "x": "2",
                "y": "64",
                "width": "92",
                "height": "63",
                "params": "0",
                "style": "3",
                "name": "sticker_croco"
            },
            "variables": [
                {
                    "key": "asset_uri",
                    "value": "clove-export:UserviewTestView:4",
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
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:UserviewTestView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAASCAMAAACKJ8VmAAAAVFBMVEX///8AAAAAAAAAAAC7jQD/60bRpQC8jgC8jQDYaGP/jYbSpgDQowD/6kaObAL/6kX+6kXZaWTqznwmw+3RowAlwuzZaWONawImwu3pznvqznvpzXtXEhbhAAAAA3RSTlMAMwAOHaHuAAAAhElEQVR4XlXMVxIDMQhEQUkDihuD8/3vaWFsXPs+u2DcPwDuFGqtJ8IFtRS4YMDYUa4FP8HMDXesJlg4Dg07VngFnuMQJ+rkP4JxaR0ypQ4i4DEecUqJBIIAC1DOAi70F9m45aQgAhnNiRREXpANHVV5PEF2oV/bBgUTSUHFeS18MwnWGyl+BMdL0eMzAAAAAElFTkSuQmCC",
        "clove-export:UserviewTestView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAACJRm//g8//OjoAAAC/YpuvIkD/aWmrlxrDAAAAAnRSTlMAZtJCCVUAAABcSURBVHheNc2xCYAwFEXRJy6gjQN8sBcFJ3gQ6xBNK0KcIMEFHNz8BG91ugu0iwZgvbUpI+xhL/B05lC4Lb4VJBWzJ43NuMbIJGeG+MdWjEkqxP6QgqEsOqDpNXyRpxk/7shycgAAAABJRU5ErkJggg==",
        "clove-export:UserviewTestView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAAAAAACJfgD/6gD//Mv/8RS/rwC7pRufXrniAAAAAnRSTlMAZtJCCVUAAABeSURBVHheJc2xCoAgFEbhP+gBamq/YjrnCwQF7YLQLCSOUUN7g8+d93ambztAu3IAtoebGURGcIXgBTrvhxFEL1jGkoqquK0OVp2MSFkwlfQ6hiNSP2qMQRYd0PQcPhPaG6PQI69nAAAAAElFTkSuQmCC",
        "clove-export:UserviewTestView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAFVBMVEX///8AAAAAAAAAAACJiYn///+/v7+grqRDAAAAA3RSTlMAZgDJ0Qj/AAAAU0lEQVR4XlXKsQ2AMAwF0d/QQ0MNM9jJAmQApGBqJEP2HwH/UHHVKw4YjAE4G9sJkdzhZrUjxZI7pCbiIDRwJ3tMr8Dm7uWHIqIfImJubATWiS0vPh8cTSsEjw4AAAAASUVORK5CYII=",
        "clove-export:UserviewTestView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFcAAAA7BAMAAAD80At+AAAAFVBMVEUAAAB72TcoYQBNqgAAAAA8hQD///9a8v8aAAAAAXRSTlMAQObYZgAAAfhJREFUSMeV1NFxwjAMBuA+ZAEDC5C4A1hy3xNsBugVb9D9Z6gkkqq2kjMVx/GQj5/fjsnb4eR25mM7uHYuhzQvLrAIvy93PopenFh0OmecD3KfNmg0WdjHC2dub1wtjnM3V0Ys4U7uc5Ct7+Zyg4ktBfdyZcuiWN/P5e/Eke3cy0UpDDex/VxqQfjF3CD4tVzZNsizoXu5cjtgthUunGOyeY9NMF1YQp0rdhejk2ibi2BwivdPdyVgcnG0+F7K52myuQg7uIjOuT5rEmzx47uUQmLZeqv1Zn2PXCiaVxn+5sIuHhN+lEK5U2MtTshT7o/gRjk9ao9w/H5QSaZq7foGxEAk5kIYUe0eTijLh7titQ0exFL0+5diUrs4kRUMnKexFuc5sxQseZPSFg9y2GRQ1QFebqer4lr5FqcMKz7b4NRiD86Ny/rPbLCHBmNwJxfX23ar7OSTxVfuzTZErUs2zgNU+IbokHrLvuFfjJFUqrduJOVBbkSe4BcjZkINTpm1WA8TsyfOWaLOUNdgLTaxmiAJ3h49WOGJtFxO8EzM8rk9erDuTJonAcmm5xAD1geJNA9Z2uUGXyLIj6jeNmDBCsu1CzTP5rxaV2MZKVZrmRgs3h/t18far4+1n+L+/A/reeiNOQ/94PAfHMPr2J6H/n6/rPOB/QFKYdhpBrFNYgAAAABJRU5ErkJggg=="
    },
    "skins": {}
};

setSkinRegistryExtension("UserviewTestView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const UserviewTestView: FC<UserviewTestViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-userview-test-view ${ className }` }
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
