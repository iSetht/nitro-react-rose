/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type AvatarEditorContentViewSlot = "action_container" | "AVATAR" | "avatar_info_text" | "avatar_name" | "avatar_name_change" | "avatarEditor" | "avatarEditorContent" | "avatarNameEditor" | "avatarWidget" | "BG_COLOR" | "bitmap" | "BITMAP" | "border" | "BORDER" | "CATEGORY_COLOUR_ITEM_GRID" | "CATEGORYNAME_ITEM_GRID" | "club_icon" | "CLUB_ICON" | "collectible_avatar_info" | "collectible_avatar_info_background" | "color" | "COLOR_IMAGE" | "content_notification" | "content_title" | "contentArea" | "effect_name" | "effect_time_left" | "effectParamsContainer" | "effects" | "effects_content" | "effectsTitle" | "generic" | "generic_content" | "get_more_button" | "grid_container" | "head" | "head_content" | "hotlooks" | "hotlooks_content" | "hotlooksChoose" | "hotlooksTitle" | "hover" | "legs" | "legs_content" | "mainTabs" | "misc" | "misc_content" | "name_background" | "nfts" | "nfts_content" | "nftsChoose" | "nftsTitle" | "palette_template" | "palette0" | "palette1" | "progress_bar_bitmap" | "rotate_avatar" | "save" | "save_to_activate" | "sellable_icon" | "SELLABLE_ICON" | "sideContainer" | "tab_accessories" | "tab_belts" | "tab_boy" | "tab_boy_title" | "tab_effects" | "tab_eyewear" | "tab_girl" | "tab_girl_title" | "tab_hair" | "tab_hat" | "tab_jacket" | "tab_masks" | "tab_misc" | "tab_pants" | "tab_pets" | "tab_prints" | "tab_shirt" | "tab_shoes" | "tabbedView" | "thumb_template" | "thumbs" | "time_left_bg" | "torso" | "torso_content" | "wardrobe" | "WARDROBE_HOTLOOKS_ITEM_GRID" | "wardrobe_icon" | "WARDROBE_NFTS_ITEM_GRID" | "wardrobeButtonContainer";

export interface AvatarEditorContentViewProps
{
    className?: string;
    slots?: Partial<Record<AvatarEditorContentViewSlot, ReactNode>>;
    visibility?: Partial<Record<AvatarEditorContentViewSlot, boolean>>;
    captions?: Partial<Record<AvatarEditorContentViewSlot, string>>;
    itemListOrder?: Partial<Record<AvatarEditorContentViewSlot, AvatarEditorContentViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "avatarEditorContent",
    "width": 490,
    "height": 490,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "490",
                "height": "490",
                "params": "4358160",
                "style": "3",
                "name": "avatarEditorContent"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "1",
                        "y": "0",
                        "width": "489",
                        "height": "110",
                        "params": "16",
                        "style": "3",
                        "name": "avatarNameEditor"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "background",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "486",
                                "height": "110",
                                "params": "17",
                                "style": "0",
                                "name": "name_background",
                                "color": "0xffff0e3f52",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "text",
                            "attributes": {
                                "x": "40",
                                "y": "15",
                                "width": "400",
                                "height": "35",
                                "params": "786448",
                                "style": "3",
                                "name": "avatar_name",
                                "caption": "%24%7Bavatareditor.title%7D",
                                "color": "0x00"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "center",
                                    "type": "String"
                                },
                                {
                                    "key": "font_size",
                                    "value": "28",
                                    "type": "uint"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_style",
                                    "value": "u_headline_big",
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
                            "id": "0.0.2",
                            "type": "html",
                            "attributes": {
                                "x": "170",
                                "y": "50",
                                "width": "137",
                                "height": "16",
                                "params": "1",
                                "style": "3",
                                "name": "avatar_name_change",
                                "caption": "%24%7Bavatareditor.name.change%7D",
                                "visible": "false"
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
                                    "value": "0x1b79ab",
                                    "type": "hex"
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
                                },
                                {
                                    "key": "editable",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "selectable",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "editable",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "selectable",
                                    "value": "false",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "424",
                        "y": "9",
                        "width": "55",
                        "height": "30",
                        "params": "16",
                        "style": "3",
                        "name": "wardrobeButtonContainer"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "button",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "55",
                                "height": "30",
                                "params": "131089",
                                "style": "3",
                                "name": "wardrobe"
                            },
                            "variables": [
                                {
                                    "key": "text_style",
                                    "value": "button_shiny_regular",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.1.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "55",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "name": "wardrobe_icon",
                                "tags": "BITMAP"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:AvatarEditorContentView:0",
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
                },
                {
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "1",
                        "y": "70",
                        "width": "489",
                        "height": "414",
                        "params": "4358160",
                        "style": "3",
                        "name": "avatarEditor"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "4",
                                "width": "486",
                                "height": "410",
                                "params": "16",
                                "style": "3",
                                "name": "tabbedView"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.0.0",
                                    "type": "tab_context",
                                    "attributes": {
                                        "x": "0",
                                        "y": "5",
                                        "width": "486",
                                        "height": "395",
                                        "params": "17",
                                        "style": "3",
                                        "name": "mainTabs"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.0.0.0",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "generic"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "1",
                                                        "y": "-5",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:1",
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
                                        },
                                        {
                                            "id": "0.2.0.0.1",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "52",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "head"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.1.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-6",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:2",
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
                                        },
                                        {
                                            "id": "0.2.0.0.2",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "104",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "torso"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.2.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-6",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:3",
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
                                        },
                                        {
                                            "id": "0.2.0.0.3",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "156",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "legs"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.3.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-6",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:4",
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
                                        },
                                        {
                                            "id": "0.2.0.0.4",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "208",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "misc"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.4.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-4",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:5",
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
                                        },
                                        {
                                            "id": "0.2.0.0.5",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "260",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "hotlooks"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.5.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-7",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:6",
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
                                        },
                                        {
                                            "id": "0.2.0.0.6",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "312",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "effects"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.6.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-5",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:7",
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
                                        },
                                        {
                                            "id": "0.2.0.0.7",
                                            "type": "tab_container_button",
                                            "attributes": {
                                                "x": "364",
                                                "y": "0",
                                                "width": "52",
                                                "height": "46",
                                                "params": "17",
                                                "style": "3",
                                                "name": "nfts"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.0.7.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-5",
                                                        "width": "52",
                                                        "height": "42",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bitmap",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:8",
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
                                    "id": "0.2.0.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "2",
                                        "y": "36",
                                        "width": "486",
                                        "height": "365",
                                        "params": "16",
                                        "style": "3",
                                        "name": "contentArea"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.0.1.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "250",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "generic_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.0.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_boy",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.0.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_boy",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:9",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "50",
                                                        "y": "10",
                                                        "width": "143",
                                                        "height": "17",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "tab_boy_title",
                                                        "caption": "%24%7Bavatareditor.generic.boy%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "bold",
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
                                                    "id": "0.2.0.1.0.2",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "100",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_girl",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.0.2.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "48",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_girl",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:10",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.0.3",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "150",
                                                        "y": "10",
                                                        "width": "141",
                                                        "height": "17",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "tab_girl_title",
                                                        "caption": "%24%7Bavatareditor.generic.girl%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "bold",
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
                                        },
                                        {
                                            "id": "0.2.0.1.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "280",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "head_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.1.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_hair",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.1.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_hair",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:11",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.1.1",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "58",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_hat",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.1.1.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_hat",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:12",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.1.2",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "110",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_accessories",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.1.2.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_accessories",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:13",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.1.3",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "162",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_eyewear",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.1.3.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_eyewear",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:14",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.1.4",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "214",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_masks",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.1.4.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_masks",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:15",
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
                                            "id": "0.2.0.1.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "210",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "torso_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.2.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_shirt",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.2.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_shirt",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:16",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.2.1",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "58",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_prints",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.2.1.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_prints",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:17",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.2.2",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "110",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_jacket",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.2.2.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_jacket",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:18",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.2.3",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "162",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_accessories",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.2.3.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_accessories",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:19",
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
                                            "id": "0.2.0.1.3",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "170",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "legs_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.3.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_pants",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.3.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_pants",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:20",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.3.1",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "58",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_shoes",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.3.1.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_shoes",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:21",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.3.2",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "110",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_belts",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.3.2.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_belts",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:22",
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
                                            "id": "0.2.0.1.4",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "310",
                                                "height": "290",
                                                "params": "16",
                                                "style": "3",
                                                "name": "hotlooks_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.4.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "262",
                                                        "height": "26",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "hotlooksTitle",
                                                        "caption": "%24%7Bavatareditor.hotlooks.title%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "20",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "bold",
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
                                                    "id": "0.2.0.1.4.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "28",
                                                        "width": "168",
                                                        "height": "17",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "hotlooksChoose",
                                                        "caption": "%24%7Bavatareditor.hotlooks.choose%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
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
                                                    "id": "0.2.0.1.4.2",
                                                    "type": "itemgrid_vertical",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "65",
                                                        "width": "299",
                                                        "height": "220",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "hotlooks",
                                                        "tags": "WARDROBE_HOTLOOKS_ITEM_GRID"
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
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.0.1.5",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "310",
                                                "height": "290",
                                                "params": "16",
                                                "style": "3",
                                                "name": "nfts_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.5.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "217",
                                                        "height": "26",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "nftsTitle",
                                                        "caption": "%24%7Bavatareditor.nfts.title%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "20",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "bold",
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
                                                    "id": "0.2.0.1.5.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "28",
                                                        "width": "140",
                                                        "height": "17",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "nftsChoose",
                                                        "caption": "%24%7Bavatareditor.nfts.choose%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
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
                                                    "id": "0.2.0.1.5.2",
                                                    "type": "scrollable_itemgrid_vertical",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "65",
                                                        "width": "299",
                                                        "height": "220",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "nfts",
                                                        "tags": "WARDROBE_NFTS_ITEM_GRID"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "4",
                                                            "type": "int"
                                                        },
                                                        {
                                                            "key": "scale_to_fit_items",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.0.1.6",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "140",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "effects_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.6.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "tab_effects",
                                                        "tags": "BITMAP"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:AvatarEditorContentView:23",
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
                                                    "id": "0.2.0.1.6.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "40",
                                                        "y": "4",
                                                        "width": "169",
                                                        "height": "26",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "effectsTitle",
                                                        "caption": "%24%7Binventory.effects%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "20",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "bold",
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
                                                    "id": "0.2.0.1.6.2",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_effects",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.0.1.7",
                                            "type": "container",
                                            "attributes": {
                                                "x": "20",
                                                "y": "10",
                                                "width": "250",
                                                "height": "35",
                                                "params": "16",
                                                "style": "3",
                                                "name": "misc_content",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.0.1.7.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "6",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_pets",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.7.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "47",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_pets",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:24",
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
                                                },
                                                {
                                                    "id": "0.2.0.1.7.1",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "58",
                                                        "y": "0",
                                                        "width": "47",
                                                        "height": "35",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "tab_misc",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.1.7.1.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "48",
                                                                "height": "35",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "tab_misc",
                                                                "tags": "BITMAP"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:25",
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
                                    "id": "0.2.0.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "335",
                                        "y": "90",
                                        "width": "122",
                                        "height": "210",
                                        "params": "16",
                                        "style": "3",
                                        "name": "action_container"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.2.0.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "20",
                                        "y": "94",
                                        "width": "330",
                                        "height": "302",
                                        "params": "16",
                                        "style": "3",
                                        "name": "grid_container"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.0.3.0",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "330",
                                                "height": "200",
                                                "params": "16",
                                                "style": "3",
                                                "name": "thumbs",
                                                "tags": "CATEGORYNAME_ITEM_GRID"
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
                                                    "id": "0.2.0.3.0.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "50",
                                                        "height": "50",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "thumb_template",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.3.0.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "50",
                                                                "height": "50",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "hover",
                                                                "tags": "BG_COLOR"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:26",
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
                                                            "id": "0.2.0.3.0.0.1",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "50",
                                                                "height": "50",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "bitmap",
                                                                "tags": "BITMAP",
                                                                "width_min": "50",
                                                                "width_max": "50"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.2.0.3.0.0.2",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "40",
                                                                "y": "40",
                                                                "width": "10",
                                                                "height": "9",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "club_icon",
                                                                "tags": "CLUB_ICON"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:27",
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
                                                            "id": "0.2.0.3.0.0.3",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "30",
                                                                "width": "17",
                                                                "height": "20",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "sellable_icon",
                                                                "tags": "SELLABLE_ICON"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:28",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "pivot_point",
                                                                    "value": "bottom left",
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
                                            "id": "0.2.0.3.1",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "210",
                                                "width": "165",
                                                "height": "93",
                                                "params": "16",
                                                "style": "3",
                                                "name": "palette0",
                                                "tags": "CATEGORY_COLOUR_ITEM_GRID"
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
                                                    "id": "0.2.0.3.1.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "15",
                                                        "height": "23",
                                                        "params": "17",
                                                        "style": "1",
                                                        "name": "palette_template",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.0.3.1.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "1",
                                                                "y": "0",
                                                                "width": "13",
                                                                "height": "21",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "color",
                                                                "tags": "COLOR_IMAGE"
                                                            },
                                                            "variables": [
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
                                                            "id": "0.2.0.3.1.0.1",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "1",
                                                                "y": "0",
                                                                "width": "13",
                                                                "height": "21",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "border",
                                                                "tags": "BORDER"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:29",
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
                                                            "id": "0.2.0.3.1.0.2",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "10",
                                                                "width": "10",
                                                                "height": "9",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "club_icon",
                                                                "tags": "CLUB_ICON"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:AvatarEditorContentView:30",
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
                                            "id": "0.2.0.3.2",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "165",
                                                "y": "210",
                                                "width": "165",
                                                "height": "93",
                                                "params": "16",
                                                "style": "3",
                                                "name": "palette1",
                                                "tags": "CATEGORY_COLOUR_ITEM_GRID"
                                            },
                                            "variables": [
                                                {
                                                    "key": "scale_to_fit_items",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.2.0.3.3",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "30",
                                                "width": "298",
                                                "height": "128",
                                                "params": "16",
                                                "style": "3",
                                                "name": "content_notification",
                                                "caption": "%24%7Bavatar.editor.content.notification%7D"
                                            },
                                            "variables": [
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
                                            "id": "0.2.0.3.4",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "300",
                                                "height": "30",
                                                "params": "16",
                                                "style": "3",
                                                "name": "content_title",
                                                "caption": "%24%7Bavatar.editor.content.title%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "font_size",
                                                    "value": "20",
                                                    "type": "uint"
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
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "id": "0.2.1",
                            "type": "widget",
                            "attributes": {
                                "x": "351",
                                "y": "88",
                                "width": "125",
                                "height": "210",
                                "params": "16",
                                "style": "3",
                                "name": "avatarWidget",
                                "tags": "AVATAR"
                            },
                            "variables": [
                                {
                                    "key": "widget_type",
                                    "value": "room_previewer",
                                    "type": "String"
                                },
                                {
                                    "key": "room_previewer:offsetx",
                                    "value": "-65",
                                    "type": "int"
                                },
                                {
                                    "key": "room_previewer:offsety",
                                    "value": "-30",
                                    "type": "int"
                                },
                                {
                                    "key": "room_previewer:zoom",
                                    "value": "2",
                                    "type": "int"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.2.2",
                            "type": "button_thick",
                            "attributes": {
                                "x": "356",
                                "y": "373",
                                "width": "122",
                                "height": "28",
                                "params": "917521",
                                "style": "3",
                                "name": "save",
                                "caption": "%24%7Bavatareditor.save%7D",
                                "width_min": "100"
                            },
                            "variables": [
                                {
                                    "key": "text_style",
                                    "value": "button_shiny_bold",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.2.3",
                            "type": "container",
                            "attributes": {
                                "x": "11",
                                "y": "46",
                                "width": "468",
                                "height": "352",
                                "params": "16",
                                "style": "3",
                                "name": "effectParamsContainer"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.3.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "339",
                                        "y": "284",
                                        "width": "120",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "effect_name",
                                        "caption": "xxx"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0x666666",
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
                                    "id": "0.2.3.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "345",
                                        "y": "301",
                                        "width": "120",
                                        "height": "18",
                                        "params": "16",
                                        "style": "3",
                                        "name": "time_left_bg"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.3.1.0",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "1",
                                                "y": "1",
                                                "width": "120",
                                                "height": "16",
                                                "params": "16",
                                                "style": "3",
                                                "name": "progress_bar_bitmap"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.2.3.1.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "120",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "name": "effect_time_left",
                                                "caption": "00%3A00%20left"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x666666",
                                                    "type": "hex"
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
                                    "id": "0.2.3.2",
                                    "type": "text",
                                    "attributes": {
                                        "x": "9",
                                        "y": "327",
                                        "width": "300",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "save_to_activate",
                                        "caption": "%24%7Bavatareditor.save.to.activate%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0x666666",
                                            "type": "hex"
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
                                    "id": "0.2.3.3",
                                    "type": "button_thick",
                                    "attributes": {
                                        "x": "347",
                                        "y": "6",
                                        "width": "115",
                                        "height": "28",
                                        "params": "393217",
                                        "style": "6",
                                        "name": "get_more_button",
                                        "caption": "%24%7Bavatareditor.effects.shop%7D",
                                        "color": "0x0aa00",
                                        "width_max": "115"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_shiny_bold",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.2.4",
                            "type": "container",
                            "attributes": {
                                "x": "356",
                                "y": "345",
                                "width": "122",
                                "height": "20",
                                "params": "16",
                                "style": "3",
                                "name": "collectible_avatar_info",
                                "color": "0x0454545",
                                "visible": "false",
                                "background": "true"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.4.0",
                                    "type": "background",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "122",
                                        "height": "20",
                                        "params": "16",
                                        "style": "3",
                                        "name": "collectible_avatar_info_background",
                                        "color": "0xffff454545",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.2.4.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "3",
                                        "width": "122",
                                        "height": "20",
                                        "params": "16",
                                        "style": "3",
                                        "name": "avatar_info_text",
                                        "caption": "Habbo%20Avatar",
                                        "height_min": "20"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "center",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_size",
                                            "value": "10",
                                            "type": "uint"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xff8823",
                                            "type": "hex"
                                        },
                                        {
                                            "key": "mouse_wheel_enabled",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "bold",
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
                        },
                        {
                            "id": "0.2.5",
                            "type": "region",
                            "attributes": {
                                "x": "389",
                                "y": "295",
                                "width": "50",
                                "height": "31",
                                "params": "17",
                                "style": "3",
                                "name": "rotate_avatar",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.5.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "44",
                                        "height": "29",
                                        "params": "16",
                                        "style": "100"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:AvatarEditorContentView:31",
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
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.3",
                    "type": "container",
                    "attributes": {
                        "x": "487",
                        "y": "0",
                        "width": "0",
                        "height": "490",
                        "params": "16",
                        "style": "3",
                        "name": "sideContainer"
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
        "clove-export:AvatarEditorContentView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAVCAYAAAC6wOViAAAAd0lEQVR42mNgIBE0N9X+R8cMtAQgC06fPo2BaWYxzEJ0X9LNUmzBTVdLaQ5GLR7eltKlYEC2DL1goInl2CzDVipRxXJ8PkMvlSi2nFTDKLKcUpeTpJ/aCYSgebRMjbgsR7GUVvkOww50AVphnJbSA6PEK70wyD4ASi17JqDhZ4sAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAGFBMVEX///8AAAAAAADtlTT/wmkAAAD/6za8AABKnYrWAAAAA3RSTlMAADNFpqXIAAAAiklEQVR4XqXQwQ3CMAwF0I6AGaESE3wgA9ji3CayMgCVFyhV18dwqAj4UIkvn97hW3bnIU+vqiPRodvieDw9bFp+9WzTZbeKBArhQGeg3eamWtdVVT+1L2bee7X70KjIzUyEG62AKyMNbW95adtL7w7hkf5RBiJd5khzCRS5YKfWlGv6Vr/OZ/vkE0g2Mf4EpIq/AAAAAElFTkSuQmCC",
        "clove-export:AvatarEditorContentView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWCAMAAABqkkW8AAAANlBMVEUAAAD/tF8AAACgOQDaain/n0r////ciUAAAACgOQDciUD/tF/aaimSSCnBVBP/n0rJdUN4MhXH7tNFAAAACHRSTlMAADMAAAAAADUJJ6IAAADpSURBVHhejdPrioQwDIbhepjZL6dW7/9mN2kldFxk9iX1jw9BBcu9dQXKOyrZO/rLIALvdZXy7pjRfGoF9n2f5c01j6hWZlZs2zbJGWob1T5ScZMTlA61ayFRPEkhGVBc+uUuEyrLWCnUKbPiQSpz7uTKz7LTEKOg/5cEPEviKxoH+LqTWIlbcztkQsPnTiVyyGGRMuBxnJilpuM2ZEI7DXBKqhSla5Iy4Ak7PUQiYfIIyiQDwo6wPrMVh7P04knNmRnWtO4cpsxXOgwI+VrDRsBPSTlBYHwuvxMW7pYl5QV7Hz/c0gtwyV/43Rh8avR8vgAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAJFBMVEUAAAD///8AAAD/6zb/c2vRz8T/c2vRz8SvKS4AAAD////WT0vsoIaPAAAABnRSTlMAADMAAACMOFDeAAAArElEQVR4XtXRMQ6CQBAF0JXODq5gt7VX8Ape4UMyvUjotaDBEGM2HIDCfpbNXs5Zd1EKL+AvX34mPxmVK6UybVL6g9oURS4qOHawdd1idsNHdyOYzsZcmeCSSpVF7TQ9RalPKlUwyHsGAS5qpk+gC0AMVIzylroPeNGQyqP53G0dBytLGu1yV8omak2m+e7d6qiWhvuiwlEBGo5rfS8Lul+rT/kX7SLOSX9/8wVQ3pP2HwWhgAAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAJ1BMVEX///8AAAAAAAAAAAAAcY8AjKsAe5oAjKqgdFbBk3MAVHH/wmlvRDWfim6gAAAAA3RSTlMAMwAOHaHuAAAAjklEQVR4Xr3QMQrCQBAF0FxBcoJ4AmG2ULeUdS/gIFiHKaxnGfAEAS/gQloVvIKXc5ogk2waC3/xi8dniqk0ywUMWVVDVNc5e//e5JvVvvdwnWjX6VbbaPmuI2rloWX1jJzueBrrkVOQi9XtU1gi4stuEQ8UtMbKFFNBwRV019ThX0o0q3tqf1bQNPX36x820kX+kVZBLgAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAJCAYAAAAo/ezGAAAAMUlEQVR42mOgF/iPDVNNHsT5fygTBYPEKJAfjha8nWqCgkFilMrTNZKNsWFK5emS/gExSNGb5yJE4gAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAIVBMVEUAAAD/////6zYAAAAAAAD/6zbtlTT/wmn/0F3///+8AABl4IiRAAAABHRSTlMAAAAzDEMHjAAAAMlJREFUeF6N0N3NwiAUgOHTsED9mcBvBBigXwMbAOoAonhfqQO0wQFM4wJeOKWctmlAveibkBOecEEO5DC0WmcLDMLJJ6Wi3GAzlLCdnKtUnJryhx6+lTB98DJWyjFUnMWghCnsYn2DU05vVe29vz1Cd1mMimzM8eqcq2QJow7sdIcY/4GKY2Wsq/6XqTp9Nl2qhG1r83paJz+0NUqbLlEqaqO40LYqE20VXzGh75GGLSq+WQTey1gVh7CYPyYiBcoBsnAhrMh6fQMyT0pvKYaM7AAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAHlBMVEX///8AAAAAAAAAAABAkgCJsgCs1DkTbwD/6zbtlTSc/DYnAAAAA3RSTlMAADNFpqXIAAAAo0lEQVR4XqXP0QnDIBAGYEdoHcFboOakGcBLF6iXBUpcQEtWcAW3rUJprMlDoT/8cHwPd5wQ4lyiEFHX4STeKSjh6ZcgAfW3Tn6xElKvzBYw4WWvKaVNJQxA7CzknDdV5gGRKABmbHXGcV3xes/NNTVOfmK+LRYblWB49p4dtl8UpqLOdr8pU1XvlJn/VEd0pCEe6WB6lUC29jeNobbfi7r2oy/tMjmxdLoliQAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAABnRSTlMA/wD/AP83WBt9AAAAW0lEQVR4Ac2VAQbAMAwA89l8Zp/O2DbgUNeKnIA4F6CNegjPX1AVaMV46locX4HpDgkBvC0HDEKE4H53KN+BDS27Q0LD+8JhqVII4IFa2Rv6WA+N59jjf+w7ugEwGhqOdeLqVwAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:9": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAjCAAAAAAyWUz/AAAAAnRSTlMA/1uRIrUAAABfSURBVHgB7dJBCoBADENR73+VHDKCDlmUj9m6aBYOZR5lLL1M0YkTdn5Fd9a305PWTxonO43e4JihUx6Ykh18wOWS4HBK8U/X/6PPhefMLpAL3gNiZa9c95QdZd06yA0qljIb7ePLMAAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:10": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAjAQMAAADGyzpjAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAE5JREFUCNdjYMAEzB9AJA8PiBRgApEKjCDS8UEDkHQSAJEtHA5AsoMFOwmRhaiE6IKYADENYjKzAYhkVECQ/DYgkoMFQUJEkNUwPmAgAAC0qA1++v5/2wAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:11": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAF5JREFUCFuNxaERwlAQBcDNnzfMCWZyMjISSQdpDEVlvwTKoAwkCETWLGccB5hzYmHHoBHqW5Hf9uC2zOA+EuzXLejjHayvCtJVSFVh/C+N0WmkR2Hblwt6emLl4YQP+joJ7522VXwAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:12": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAF1JREFUCNdjYCABMDqAKbEDYIrDAEwZCIApAQ4IBeHxPwBTlhFg6mQYWHegJohimqjSAKRYFoqATGNVFAJRnIpCCkjU/38gio+BEWSMBNAOkMlghEbJ////gYFkAACXig8Mjioe+AAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:13": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAjCAMAAADc+cjbAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAGRJREFUeNrl0kEKwCAMRNH8+1+6UMhiIPQrboTORh2eYMD6cYgozjP1dYmxQnVy186Zx+5FeDaIdu6PmbmPes5hj78VsMSJTjzknZnTWfphSJcBq/zb3MXdu3bunrJAbD106vI8vowAhLTZt94AAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:14": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAjCAMAAAA3znPYAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAFdJREFUeNrtkDEKwDAMxOr/f7qYDodR0NAtITf5dIJAnpszU53ZRP6MyA1MVuRLoHJipz5UYixDpq5gQ56lgIaNh4IoYOL+3y7cROx9EcmHC6K+Qjdb5AUE9ACwyCE2sgAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:15": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAE5JREFUCNdjYKAOkLD7YQCkDBxZJICURiOTBpBSZ2Q8AaQUmBo4gJQAi4MAkOLgUFAAUuwf5A9gGsMOEeNQwE2xOCBTTA1gihlCMRLnWADc2gn5BxN+twAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:16": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAiAQMAAAD1dxIxAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAEVJREFUeF6txSEWQEAUAMDxFW1FcaNTeBvdyo+O5Sougi4JpowvSi4w3ifUrIm2HQ1JpcP4zi4qVtEwi8Skh0H8V7kvXzw+UAsDGxbgwAAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:17": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAiAQMAAAD1dxIxAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAFdJREFUCFuNyCESAjEQAMFel6gEhyOSZ0TyK1by3EOiggBBUSduTFcNB2p5gb62xMg+Me/bQNIJlH88WnTcagxca0ycayTK6wklT798Z40d2gc7tLUc6Q1wyBBSCUjVtgAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:18": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAdCAQAAAD4b3+5AAAAgUlEQVR4Ab2RUQqAMAxDe/+reMgIQ/eY60fsoDzQGfsIZXF90cDMl4GHyHUmdp1QPIF0nQ5iX+fsj6ZzhL4OSsPk3a1zWdGsDzhPHD3rhlxHgFxWj85XXVdNR1ZZP2yHot6wu4rtets1MXafnLef7w5mO4i4cu+x/wL91oEb2Qi4AQ4pKtzvlSpKAAAAAElFTkSuQmCC",
        "clove-export:AvatarEditorContentView:19": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAjCAMAAADL21gSAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAGxJREFUeNrl0UEKwCAQQ1G9/6W7CA6Vh7PoolAadGH4ieiM32jedUTGqBVMZquKIZNw1UolSTNF5Igl2VfVuTP5GMym6QkEhUcKi1hfvo1FZjlzqRypugWGOTAlsHAgPDuF70C1ewpG5Ss/oAuiHwCYxK6xPQAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:20": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAADdJREFUCNdjYCAXMP7/A6KYlmqBKNa9b0EUGwsziGJRUQQLHpMF8xgYsVDsEIqVIor9738ynA4AeJMIM/Kvl88AAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:21": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAEBJREFUeAG1yMENwjAUBcHhIUtIOSRKRZTmsnPA/rgJz23XTu8xIS0EiCi8nuZHvs0tQXHUqNl91ry6c1V1G/wB4mEQTakVyIsAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:22": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAjAQMAAAA+K8GUAAAABlBMVEX///+rq6uMGH69AAAAAXRSTlMAQObYZgAAAGFJREFUeF6lxrENgDAMRNFzRJEuNKkoqJBSM0EaNmCfuGAEBkzJFA62R4Cvk97hd9SdfXbOaLQ7icK5EEDIBYyw5AcVAVtxDqddSRSeIilD1qEwdTIAA1oFGWzz28YQfO0FPeEVWO4Z41EAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:23": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkBAMAAAATLoWrAAAAIVBMVEUAAABEPU6Rg6bIyMiLi4vx8fEqJi////9S+f8AAABuZH3hVUzHAAAAAXRSTlMAQObYZgAAAG1JREFUeF7djDEKhTAQBbdMjuAVrG08Qup/BC+ynS+dBALyOxvPKcsSnuQACg4plmHy5AGCvXY5q5oAoKxc3F0zeUdnUGdwXM3mX2Ll83Xix2ClxCVBGdldTka+F8dBOsqxdebbkfxbRCKjd7gAKTgrb7ieDOEAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:24": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAYCAMAAAA4a6b0AAAAElBMVEUAAAD///+lzOF4stJGirEAAAAJtUXpAAAABnRSTlMAgICAgIAFFwHTAAAAaklEQVR42qXRQQrAIAxE0Zqk979yrV/5UBddOIsh8MAEvE5yr2xgvtB6KEiYkYQIapKSEUlt0kMhPlaZRQ0SOtUqyPXEI1w/VjEqvJ8RkYwIVA0ZI+AF+cYLpCKCtANEBGnZLfz8nHad5AFt4AOpT0d/kwAAAABJRU5ErkJggg==",
        "clove-export:AvatarEditorContentView:25": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAQCAYAAABz9a1kAAAAL0lEQVR42mMYBaOASNCAD9Na/eB1SMWmS8gYXSG11Y86ZPA7ZDTXoOPR0nMUEAMAkT6/QQjAfv0AAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:26": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAQAAAC0NkA6AAAAqklEQVR4Ae3YQQrEQAhEUe9/G88xh6rZDiJNDfZvQmj+Pm+VRI2Pm5rCy3i40QiRn4MYQJZ8yCByncEMAQ9aEPlfC2ZOGExL5KCOMYgR0yM5b4FoI1IYgChMRXJfDSIMUUFybwURiugHSaA3IsIRxYAwushF3oTQL+P9QPrIuZ9WkMjhQSIw5Pxwx4+p/MDNrw78EsSvc/xiyq/Y/LHgCWePkvweeIoCjmpfoJTVJ77O484AAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:27": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAJBAMAAAD5iKAgAAAAFVBMVEUAAACYNwDQSwD/////6wAAAAD+sQBKc9rsAAAAAXRSTlMAQObYZgAAAEBJREFUeF4lysENgCAMBdB/cQBDwwC1YQHjBp87CS0bdP8VJHp5p4cjIgYWbyam1POBi5QOV7Pt9WlN+z5k/v8FD8IKSVlT+1kAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:28": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAASCAYAAAC9+TVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAACCSURBVHjarNTNDYAgDAXgbsNursgu7sGpnGrqo7/RwwuJhA9aIsTM9DX+BBFjWogFRFAI8H09iSAXkcVrjgNqIWuOF9hGsCwBU8QDsCcIuYD0Qo8edAC6kbLQ+qYh80qtXRGDubj2Yp/OXSqB09rHbQD5v5KWFl1xFQifgl/ek072AGCGrrCIJkjqAAAAAElFTkSuQmCC",
        "clove-export:AvatarEditorContentView:29": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAVAgMAAADgAIwZAAAACVBMVEX///9zbWckIh3PRG6xAAAAAXRSTlMAQObYZgAAADFJREFUeF6lzCEBACAUxNARghKkIAJmfX4JSlxKBIIATEw+Xl1BnSza166ytUhSjIQDeWEQVoz3w48AAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:30": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAJBAMAAAD5iKAgAAAAFVBMVEUAAACYNwDQSwD/////6wAAAAD+sQBKc9rsAAAAAXRSTlMAQObYZgAAAEBJREFUeF4lysENgCAMBdB/cQBDwwC1YQHjBp87CS0bdP8VJHp5p4cjIgYWbyam1POBi5QOV7Pt9WlN+z5k/v8FD8IKSVlT+1kAAAAASUVORK5CYII=",
        "clove-export:AvatarEditorContentView:31": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAdCAMAAADmfH47AAAAGFBMVEX///8AAABLpdUfT2o4d5oqYoFCi7IfT2uXzP6zAAAAAXRSTlMAQObYZgAAALNJREFUeNq10zESwzAIRFEvlvD9b5zFjLNS5AQ3+Q3DzCto2MYAbEWiZobndN/xkLYmXNEuXNDeC4yII2iF4e4GWsoC47SN2EdMjTtK24lDCzvD6EGa9gNTm5/hnSe1lpj6wuIqaVtx8tnH2oSphSMCRfkbe3M14tT/walr7HiO06auMO2M/QuW1SFB7rHLCgPuKzZHWulQxxHcjFiJLngDo7+C6KQTR1ACCy6/W1rX1ZX0BZG/DCOsIczZAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("AvatarEditorContentView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const AvatarEditorContentView: FC<AvatarEditorContentViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-avatar-editor-content-view ${ className }` }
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
