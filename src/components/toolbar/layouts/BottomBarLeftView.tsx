/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type BottomBarLeftViewSlot = "arrow_container_left" | "arrow_container_right" | "BUILDER" | "CAMERA" | "CATALOGUE" | "collapse_left" | "collapse_right" | "FIT:toolbar" | "GAMES" | "HOME" | "ICON_BMP,#icon" | "icon_me_menu" | "icons_toolbar_builder" | "icons_toolbar_camera" | "icons_toolbar_catalogue" | "icons_toolbar_collapse_left" | "icons_toolbar_collapse_right" | "icons_toolbar_games" | "icons_toolbar_home" | "icons_toolbar_inventory" | "icons_toolbar_navigator" | "icons_toolbar_progression" | "icons_toolbar_reception" | "icons_toolbar_stories" | "icons_toolbar_wired_menu" | "INVENTORY" | "line" | "main_toolbar" | "MEMENU" | "NAVIGATOR" | "PROGRESSION" | "RECEPTION" | "STORIES" | "TOGGLE,VISIBLE_HOTEL,FIT:toolbarHome,HOME,VISIBLE_NOOB" | "TOGGLE,VISIBLE_HOTEL,FIT:toolbarStories" | "TOGGLE,VISIBLE_HOTEL,VISIBLE_ROOM,VISIBLE_GAME_CENTER,FIT:toolbarNavigator,VISIBLE_NOOB" | "TOGGLE,VISIBLE_ROOM,FIT,toolbarProgression" | "TOGGLE,VISIBLE_ROOM,VISIBLE_COLLAPSED,FIT:toolbarInventory,VISIBLE_NOOB" | "TOGGLE,VISIBLE_ROOM,VISIBLE_COLLAPSED,VISIBLE_NOOB" | "TOGGLE,VISIBLE_ROOM,VISIBLE_GAME_CENTER,FIT:toolbarReception,RECEPTION" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,FIT:toolbarGames" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,VISIBLE_COLLAPSED,FIT:toolbarCatalogue,VISIBLE_NOOB" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,VISIBLE_GAME_CENTER,FIT:toolbarCollapseLeft" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,VISIBLE_GAME_CENTER,VISIBLE_COLLAPSED,FIT:toolbarCatalogue,VISIBLE_NOOB" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,VISIBLE_GAME_CENTER,VISIBLE_COLLAPSED,FIT:toolbarCollapseRight" | "TOGGLE,VISIBLE_ROOM,VISIBLE_HOTEL,VISIBLE_GAME_CENTER,VISIBLE_COLLAPSED,FIT:toolbarMeMenu,VISIBLE_NOOB" | "toolbar_items" | "WIRED_MENU";

export interface BottomBarLeftViewProps
{
    className?: string;
    slots?: Partial<Record<BottomBarLeftViewSlot, ReactNode>>;
    visibility?: Partial<Record<BottomBarLeftViewSlot, boolean>>;
    captions?: Partial<Record<BottomBarLeftViewSlot, string>>;
    itemListOrder?: Partial<Record<BottomBarLeftViewSlot, BottomBarLeftViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "bottom_bar_left",
    "width": 623,
    "height": 46,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "623",
                "height": "46",
                "params": "0",
                "style": "9",
                "name": "main_toolbar",
                "color": "0x055534e",
                "tags": "FIT%3Atoolbar"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "60",
                        "y": "25",
                        "width": "35",
                        "height": "16",
                        "params": "16",
                        "style": "3",
                        "visible": "false"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "clove-export:BottomBarLeftView:0",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "1",
                        "width": "15",
                        "height": "46",
                        "params": "16",
                        "style": "3",
                        "name": "arrow_container_left",
                        "treshold": "0",
                        "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CVISIBLE_GAME_CENTER%2CFIT%3AtoolbarCollapseLeft"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "-2",
                                "width": "15",
                                "height": "45",
                                "params": "1",
                                "style": "0",
                                "name": "collapse_left",
                                "background": "true",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "13",
                                        "height": "45",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_collapse_left",
                                        "treshold": "0",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:1",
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
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "1",
                        "width": "15",
                        "height": "46",
                        "params": "16",
                        "style": "3",
                        "name": "arrow_container_right",
                        "treshold": "0",
                        "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CVISIBLE_GAME_CENTER%2CVISIBLE_COLLAPSED%2CFIT%3AtoolbarCollapseRight"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "-2",
                                "width": "15",
                                "height": "46",
                                "params": "1",
                                "style": "0",
                                "name": "collapse_right",
                                "background": "true",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.0.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "13",
                                        "height": "45",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_collapse_right",
                                        "treshold": "0",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:2",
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
                                            "key": "zoom_x",
                                            "value": "-1",
                                            "type": "Number"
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
                    "id": "0.3",
                    "type": "boxsizer",
                    "attributes": {
                        "x": "19",
                        "y": "0",
                        "width": "607",
                        "height": "46",
                        "params": "16",
                        "style": "0",
                        "name": "toolbar_items"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "8",
                            "type": "int"
                        },
                        {
                            "key": "padding_horizontal",
                            "value": "0",
                            "type": "int"
                        },
                        {
                            "key": "padding_vertical",
                            "value": "1",
                            "type": "int"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "RECEPTION",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_GAME_CENTER%2CFIT%3AtoolbarReception%2CRECEPTION"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.tooltip.exitroom.hotelview)",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.0.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "8",
                                        "y": "5",
                                        "width": "28",
                                        "height": "28",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_reception",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:3",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.1",
                            "type": "region",
                            "attributes": {
                                "x": "53",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "HOME",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_HOTEL%2CFIT%3AtoolbarHome%2CHOME%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.tooltip.exitroom.home}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.1.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "6",
                                        "y": "5",
                                        "width": "32",
                                        "height": "30",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_home",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:4",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.2",
                            "type": "region",
                            "attributes": {
                                "x": "106",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "NAVIGATOR",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_HOTEL%2CVISIBLE_ROOM%2CVISIBLE_GAME_CENTER%2CFIT%3AtoolbarNavigator%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.navigator}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.2.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "5",
                                        "width": "44",
                                        "height": "30",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_navigator",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:5",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.3",
                            "type": "region",
                            "attributes": {
                                "x": "159",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "PROGRESSION",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CFIT%2CtoolbarProgression"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.progression}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.3.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "44",
                                        "height": "37",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_progression",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:6",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.4",
                            "type": "region",
                            "attributes": {
                                "x": "212",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "GAMES",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CFIT%3AtoolbarGames"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.games}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.4.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "6",
                                        "y": "0",
                                        "width": "33",
                                        "height": "43",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_games",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:7",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.5",
                            "type": "region",
                            "attributes": {
                                "x": "265",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "STORIES",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_HOTEL%2CFIT%3AtoolbarStories"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.stories}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.5.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "5",
                                        "y": "1",
                                        "width": "35",
                                        "height": "37",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_stories",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:8",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.6",
                            "type": "region",
                            "attributes": {
                                "x": "318",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "CATALOGUE",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CVISIBLE_GAME_CENTER%2CVISIBLE_COLLAPSED%2CFIT%3AtoolbarCatalogue%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.catalogue}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.6.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "4",
                                        "y": "1",
                                        "width": "37",
                                        "height": "37",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_catalogue",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:9",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.7",
                            "type": "region",
                            "attributes": {
                                "x": "371",
                                "y": "1",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "BUILDER",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CVISIBLE_COLLAPSED%2CFIT%3AtoolbarCatalogue%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.builder}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.7.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "5",
                                        "y": "1",
                                        "width": "35",
                                        "height": "37",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_builder",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:10",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.8",
                            "type": "region",
                            "attributes": {
                                "x": "424",
                                "y": "1",
                                "width": "45",
                                "height": "43",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "INVENTORY",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_COLLAPSED%2CFIT%3AtoolbarInventory%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.inventory}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.8.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "44",
                                        "height": "41",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_inventory",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:11",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.9",
                            "type": "region",
                            "attributes": {
                                "x": "477",
                                "y": "1",
                                "width": "45",
                                "height": "45",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "MEMENU",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_HOTEL%2CVISIBLE_GAME_CENTER%2CVISIBLE_COLLAPSED%2CFIT%3AtoolbarMeMenu%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.memenu}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.9.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "-1",
                                        "width": "45",
                                        "height": "45",
                                        "params": "16",
                                        "style": "3",
                                        "blend": "0.9"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:12",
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
                                    "id": "0.3.9.1",
                                    "type": "bitmap",
                                    "attributes": {
                                        "x": "1",
                                        "y": "-1",
                                        "width": "44",
                                        "height": "41",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icon_me_menu",
                                        "background": "true",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "handle_bitmap_disposing",
                                            "value": "false",
                                            "type": "Boolean"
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
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.3.9.2",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "-1",
                                        "width": "45",
                                        "height": "45",
                                        "params": "0",
                                        "style": "3"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:13",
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
                            "id": "0.3.10",
                            "type": "region",
                            "attributes": {
                                "x": "530",
                                "y": "1",
                                "width": "45",
                                "height": "45",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "WIRED_MENU",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_COLLAPSED%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${toolbar.icon.label.wired_menu}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.10.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "3",
                                        "y": "0",
                                        "width": "38",
                                        "height": "45",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_wired_menu",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:14",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.11",
                            "type": "region",
                            "attributes": {
                                "x": "583",
                                "y": "1",
                                "width": "45",
                                "height": "45",
                                "params": "1",
                                "style": "0",
                                "dynamic_style": "lifted_hover",
                                "name": "CAMERA",
                                "background": "true",
                                "treshold": "0",
                                "tags": "TOGGLE%2CVISIBLE_ROOM%2CVISIBLE_COLLAPSED%2CVISIBLE_NOOB"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${camera.interface.title}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.3.11.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "3",
                                        "y": "0",
                                        "width": "38",
                                        "height": "45",
                                        "params": "208",
                                        "style": "0",
                                        "name": "icons_toolbar_camera",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:BottomBarLeftView:15",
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
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.3.12",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "636",
                                "y": "1",
                                "width": "1",
                                "height": "40",
                                "params": "16",
                                "style": "3",
                                "name": "line",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:BottomBarLeftView:16",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.4",
                    "type": "border",
                    "attributes": {
                        "x": "-6",
                        "y": "0",
                        "width": "20",
                        "height": "43",
                        "params": "16",
                        "style": "2",
                        "color": "0x03b3933"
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
        "clove-export:BottomBarLeftView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAQBAMAAABuGdtpAAAALVBMVEUAAADR0dH///8mJiacnJz09PS4uLjp6elra2vd3d1CQkJYWFjFxcWNjY2qqqqBgmSYAAAAhklEQVR4Xu0dA2AjQGy2bdu2bdu2bZtv27Zt27Zto7bdITnbBgtF0LMAXYU1NHoDkBtEVhKxPgDkRFGVUkxVLdRUfLVM4BarTRRYU0RZ+pa6wJRmXH2l5aoiymIhKQK3yKGv5eEiyt7Qi1DaKVJlvkCWx3ApTIlLbZrJnliX7SFPjwGVqAoAr9MWtEP5Q6kAAAAASUVORK5CYII=",
        "clove-export:BottomBarLeftView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAElBMVEWcl5H///8AAAC8trAAAACcl5Eob2b7AAAABHRSTlMAAAAAs5NmmgAAACxJREFUeF4NibENACAQhCgc4GMcwQ1+Bnst2H8VryCEQA2pI9tLFJrlYybyPk/8BRNoV5ftAAAAAElFTkSuQmCC",
        "clove-export:BottomBarLeftView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAElBMVEWcl5H///8AAAC8trAAAACcl5Eob2b7AAAABHRSTlMAAAAAs5NmmgAAACxJREFUeF4NibENACAQhCgc4GMcwQ1+Bnst2H8VryCEQA2pI9tLFJrlYybyPk/8BRNoV5ftAAAAAElFTkSuQmCC",
        "clove-export:BottomBarLeftView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcBAMAAACAI8KnAAAAIVBMVEX/////4AP/zAL/ZgH/zQP/4AL/ZgD/4QP/zAMAAAD/ZwHDoLaAAAAAAXRSTlMAQObYZgAAAOpJREFUeF6lkDGLhDAQhae9cgpZtg0WXh0QtBQLt7QIsnVASGllb+V16wblZtut7n7lvQl3sP09RPLxTR5JSF5CRPuJZ3d1zDzJjWhjdu7aA09REvZ8Htwwc6xutGc88FltFkuhPVnWxGdFe88TcJ5ggVvW/+FhA22pVH8z7L/w05gufaaJZUX3tsGyUDwsEIS03Wqi/7XvJg2rNXnTXgrY/FGjqjELUOcfarFYP7RgSVWY1b0FqsZA96Xt2otZF5PjGK8vqRcUX45jOLy1tfhAb9EiAvyujkAkil/H045egKpr1d4GIeiX/ACQqnhyJJYvbgAAAABJRU5ErkJggg==",
        "clove-export:BottomBarLeftView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAATlBMVEX///8AAABrVSV6WSF/ZTVUQBM7KgU7QUEAAAA7KgVQISV6WSFUQBNrVSXPiAz/6LCub2z/zAOqPkB/ZTWfZ25nNDp5Q0x5Qkqii1oAvNLgoK5IAAAACHRSTlMAAAAAAAAAALfnUqEAAADXSURBVHhepc1ZbgQhDEVR05keU81D9/43GmwQFhIkinIlq/xxTBEROEPjcF6H+0nAJeDQ1Hhc5+HwfO57HRvxkApwB0II1tZJQQHOq9zr2BihwCFf6kgsjAC917ExssjAhu4LLBjofTM2higAYdDOgoFFP5sEPgwZYOqWxTuZT6wruJWr++xZJECGwcu/Mqj7PGVBRAy89wXILkCEgHI15eoLIgTof+dZd8EwAqRpdVz6cgWYFmzb9ldA1AL8BrZ/gntZlrsHfDcFI6HgbSAUDAWo9IVBRN+FUijFJvH5NQAAAABJRU5ErkJggg==",
        "clove-export:BottomBarLeftView:5": "data:image/png;base64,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",
        "clove-export:BottomBarLeftView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAjCAMAAADCMPhoAAAAIVBMVEUAAAD///8AAAC7y9YAnNE5zf9MaH0AZYf/zGb//8y6ginxQzjkAAAAAXRSTlMAQObYZgAAANVJREFUeNp9kEEShDAIBGVI1Pj/By9Zh6UwrBy8dFc7lS0f7LaXwxjjfFFgEG+GYRGMv4JhO8sIimnEAgoAHtPk5td5YWq9dyBPo/Dlx9FbMyVNYwLzM7kZyNN4DLgA3X2an+bArjunERsPgYk5zbHmgCfgeAlwhWPYBY8EMd/nJ0SCvPVJyOWRmNwEHoW8goJzWRJoc78LqkXiMMO56JpQGvzDmmCDfEmE0W+hTOg0QF6tUAGgjuWZ0NsRdUzuiRLXicBlInCZqDETCdeJwHUicGkU+AORQggS2pd5hgAAAABJRU5ErkJggg==",
        "clove-export:BottomBarLeftView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAlCAMAAACAj7KHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACxUExURQAAAM+ibceNU8qWW8+fesikgp9eHbFvLqNgIMN2MaZ3Qte0k9OngoxQIJ5hML2Yd7JwLqVgH7GJaIlKJ3c4Fqh3QWo4Fm02F59iMWs8En9HJ4lLJ4xPHzUdDJi1wohPH2w1FsPi+oBIKG01Fsbk/7SGUP///5i2wpm2w8Pm+pm2wn4+GZ9kMX07GMmIP4dMH8Xk+r2Xdp9dHXM4FbBpNJJTIpdpPYlDGrWHUGIyGwAAAK4+aUYAAAA7dFJOU/////////////////////////////////////////////////////////////////////////////8AocQ7HgAAAAlwSFlzAAAOwgAADsIBFShKgAAAAZlJREFUOE91km2X0jAQhafFTQlro9gYEDDdugNkkaq7vvP/f5h3pikreLzzoSfznDsvSek0ikaN5/FLRVlMismLmyKzTMhUppraqZ2Vs9uXmszc1C6HnZavbiU74OoMXP16Xr4RpNS4uvGNz8zYt0VBAwEIiwWgoqWx84GQc755Vy9Wfu3XNejGzq1OqBYiQWITo51m4pvwHmiFgmu/9MtM1BIoRmpXi9WdIOftRAksFLsOCOzDPfh9qUS6RO4EgaFLZbYzmQ1EHDuEsCy0VwsL2ilkuKNuKZb94BExomNBhAFoz3v1iLod43QmqcudtGB64NyHUkxdwnCqh8jpTGJUpMGRYyZLTwzTiCIfItNHbENHH6TcqAMiE90nJUyhcYCb+k9CTBM+Y9W92KKYv1Df47mJKlxoS4y+QhIz9fZGJ6jwD8AFphqvTaoBhdC2Q0pygzDBo8EjC2uf0xBu5+lxg8f7GkJ/TTbuSf7Eb99/XJIThVEXAJ7jz7Ouqv0Kx3D87YIL23+IxFbius+zcm7Q5elv/Y+cTn8AIH9wpTJy6gMAAAAASUVORK5CYII=",
        "clove-export:BottomBarLeftView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAnCAMAAACylgF9AAAAclBMVEX///8AAAC8eAP/213ryldmMwAiIB4AAABOVGk5PUwdIClmMwCDip////+3dACZZjPpyVe7eQXc5OnMmWa6dwNDERHmxlQzGgC7dwO8eAOqt7yQm5+/fQqrOzu6dwTBeQDqylnpyVjz02P92Vzuzl7JgADO2xOVAAAAB3RSTlMAAP3m/QAAq8iA0wAAAYtJREFUeF591ImOozAQBFCYzG51t22u3HPt/f+/uNXGgITiFHKjyC9FJCdptrRM08BTXpTsDVSiKNonxkksqGrOZ1M7n5+bTwCfzwygeJveOFEziDC8T++cETUjAHRSTqkYrxFb52MjJtEUalFMHhpER6Kq4iTisYkSs+G9ajSaCi+LWjHCrRhFJEZiqRlXwmkV44gdolxSIQ3UXIgr05qBcVsJDY9NPlJTFeXE/izQLsZApJzFbN+IHu0cKJkRKMmabMJqBARcsjde5KGJlnssomyt5ht6JkOdOCYtP6DNAH0AEMiuiMir74/YDAX2uYYQiBbjHcM+7sKxx9Yz3HbpfsE/43Ezh9stpaGbV+oG3rufaJYigGageUk/0olJpy6d0jgO3JiLcMymKz1uxi6N6ePDDYtAEhbzwiv3dLTp66uYgJ6E5s8/7zlxzWbkuMzPCk78LHC433Lu3ZLf+c3HPhMaR4fXNZfL32Eg8RonxbTYh6TU+Hblj+97qWkXs09TasK1aooDM2/8ByH0H93XM26RAAAAAElFTkSuQmCC",
        "clove-export:BottomBarLeftView:9": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACUAAAAlCAMAAADyQNAxAAABmFBMVEX///8AAAD09PT6+/f6+va/tZJwm6Rvm6NDanFvmqNFbHIAAAD/mwBtlZvy8vL/0DT/zzRvlZxulZxtlZxvlZ1GZm5FZWxFZm1vlp2Ug13/mgBFZW1FZ21FZmxEZm2bMwDQaADPZwCrrXLQZwClXyVCWV3/zjRGZm1FZ25tlJtvlJxCWFxbd33QZgBulp18SRzOZgBcdnxCWl5beH1cd31xjp2tra18SR2cNABDZWyUhF4wMjdEZmycNQD/nAGbNACqrHGTglwyMjdulpxulJymYCaVg11RbHFDWV17SByqrXL/mwFvlJvPZgClXiRulJtdeH719vf/zzNxjpymXyVcd3x8Sh18SBynYCZDWFwXFRWmXiVSbHGprXL/nAKsrXJDWVxRa3BjfYJjf4P/zzVkfoJQbHGsrnOrvMVbdnypl11CWl0fhbJEZWxbdXtdeH2nXyaUglx8Shx8SR5vlZucMwClXyRGZmxBWV2qu8T09vfz9fYxMzhwjZwxPkSqu8Xy9fZjf4IihLKollxjf4SaMwAxMTYwPEPfavAjAAAAC3RSTlMAAAAAAAAAAAAAAJEYpv8AAAKHSURBVHheZc5lz+w2FADh3UuFcZiXmV9mZr7MTGVmZv7bja2o2yijfLCcR8cnl3QuCZJDLpMEKmi1FMuSseF2a2nqEXkVKnVMzTk4mALuohhCRUrB/daJ+o9vIZGhdwzTFCQq2edELq6maH2goJ9NL2/WthKlzNefg9xZIrqh5rIpJvTFK/piouBq6wuUiRVYVrfYsxFN/Xe9oH+IUnzaWlJGBrZThqL/MFaLerW6rCfqZGrpKomx+qi8PKJQrdbqzY0NUC/CPZDGsTyaExPNOkDh5lZtolmrTwtBrOLwXdifLAOic1MY9VpzGmFubH1V3QA1S65E2bY/grUfY1UwheiIuhBic2v5L0qeh1Rqpcs+u2u7u4g3TdMwRSxFQX6AFpJLwnXg7zWE0E3pDLFpCENA3+ru/6fy7A8c4Ioo6B0zTs4EVyuDNVassKI5IApPRcfoCKMD/UEFZtDIjVkInuOCOFMLYdse7LRHhIwVgQv0BjYIAZrrw3ZjZ/aOmjVme4weQNGxwR50pXln+7PjI6yUCr5kfjaC0p7dL9F40jhtNKL2G+rFMcNh5nF79RA8m1g8i9HzFy/R0qri8tufwyiKsDh9f/uPaLU9P0MxpXLnmfTeevvo2+EqIVF0uHM8OwLLKafUBTmM+feuf4DFsN1uz4ET+qRQ7iJB0Q7h4+s4zH0yAtcpSpMKvwIVWwNs5oaEzgqUsoqY0rUmcSEMA7hEJaMCC+XW3b3Lcp9XXs0jV0/HunVNOdVrr+fzlL7JqBz4li1dXgVBL4u4cQN6kw5JvfUSWcV3fA/0en33muV1gwB+eDfD+Olnecm4X/g1O4xbt5A8n8TCP/GsTJC+YGEhq7Kh0L8mZl6cUDmYvAAAAABJRU5ErkJggg==",
        "clove-export:BottomBarLeftView:10": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAhCAMAAACP+FljAAAAOVBMVEUAAAAAAADHhhamZQD+qQ3/4iSvZAD/64v/5DCCQA/8uoz/5a7/zk63XSeAPhDcqk6rfCPSdD7etS3lPIjhAAAAAXRSTlMAQObYZgAAAS9JREFUeF590OuSwiAQhFF7LkASr/v+D7vTDBHdpLar9IffCaG8zGHscj7A3My9+TlhFnea1k4IvIl5tOYUhkP37EP4HwFzEaeI5nYQEPdi7CnEYwLMLm7F3Dy33zYIBuAbbAoTs7yRIbt46b+lsdCs+z8C/lCMgpMiWecLxgkyc6/GTmBmeYIwW9YV+PkGe3cDXrf7fV3xCSLFp5gxv1632yQEwhomc4JJwM7HMw8wyQXZxYR5AgBBCEp24M7Wv9mfdYAQ2VcmvEFdAAzALh9AtYPlsQNpgd5A9XpV1EettQNYdJF5wjUW/QkgLynNSqwDBXN21f2SaFwA1V7BTqnaAQm36ni6jk5CMIZtUxI8lqUis25bghRJABCMzH4k9YmTPAmAmc/JzOfk38x95V9uixMJJR3gjAAAAABJRU5ErkJggg==",
        "clove-export:BottomBarLeftView:11": "data:image/png;base64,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",
        "clove-export:BottomBarLeftView:12": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAMAAAANxBKoAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAGUExURSojHAAAAJ/+ImwAAAACdFJOU/8A5bcwSgAAAAlwSFlzAAAOwwAADsMBx2+oZAAAALtJREFUSEvtjkcSwzAMA63/fzoiuFa3VXLJITtWIbCj8RV2+Nq+gLGkyRATxDfVjFJB5RQTdQe1ke90AxAi6UozBCXb5A8g3TbpI25hk70g7cQmeeXQZp7wczbTlL/dc2Iv6hI3bG3r9tafuL2km7ZjxyV7QTdJ36KtJXuqm8IySB+QYJvcCPkQ1ZJsEzQDVLqjXdB1qELxw6Gu8Fx1Y/c+oY5IYacHII/cKrsZnNLthOohweCMnwOCmxA+RHsCvzlx3I0AAAAASUVORK5CYII=",
        "clove-export:BottomBarLeftView:13": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAMAAAANxBKoAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAGUExURVNSTgAAABZlcDMAAAACdFJOU/8A5bcwSgAAAAlwSFlzAAAOwwAADsMBx2+oZAAAAL9JREFUSEvtjlEOhDAIRPX+l16HTtuhWiAm/u3LSoF5Wz3OlWPAheBX1AQGRMdFWEYwh1sElqW7ia3D7Xu3cYFEbAJZw3aGssR2JPIUUFN5KM1GFzPswtVdMrstYmiXrublsDknfG4XP9tMe4r87Ttv7KIOET7HBHhf2yXdNPyKNgr/ldEke0q2VetSnUormd4F1lgfcT8ifYbj3OsSzWbju710T/6y1Nwiea0fgb+NgsCALOMFtQsuhIfVlvP8AV3eBsowY2DVAAAAAElFTkSuQmCC",
        "clove-export:BottomBarLeftView:14": "data:image/png;base64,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",
        "clove-export:BottomBarLeftView:15": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACYAAAAtCAYAAADC+hltAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyRpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoTWFjaW50b3NoKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDowQjI0N0M1NkE3MUMxMUU0OEZEOUI3Q0IxMjRCOTRGRCIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDowQjI0N0M1N0E3MUMxMUU0OEZEOUI3Q0IxMjRCOTRGRCI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjBCMjQ3QzU0QTcxQzExRTQ4RkQ5QjdDQjEyNEI5NEZEIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjBCMjQ3QzU1QTcxQzExRTQ4RkQ5QjdDQjEyNEI5NEZEIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+/nz67QAAA0NJREFUeNrMWb2O2zAMtgN36NrnKFDgnKFLhz5H15z9TFZu7XPccEuHOMC9SNeOrqiGKkOR1I97QAUYckSJ30eKkiinf/9l7lrLr5dl02Reb18zjvcf9pCa5qlb17UbxzG242+3LBsHQ0Lb14dEX//8R4ZjhlZS43E0+4B8fflLDsYgoafXa9IfZUAQxgw5N0tW50hxchQYSJ0+pR7DdugH5AZO5nK53A04Ho8bB6spgdxlNUlBgXYqPwApIMMJ0ZKTv0VJppIGcpFHWH91/MexOxVMJfTrnq8pMXd2b+KBp+/n7vTtsTt5YHhPptLLsN+u7QI8A1tDjRxBkYQki9sHLBgaPz7Yk/iiMgjmHClODoP//CFv8ONPJcZyQV5Kim62QAz0otESQSSE/YLHfCkC6vu+OcYohqSHywOxxS3d/1TmaW4PfqpEKnuNHfYS0k4ClLcSHPYSwhUnHUV7CPaQj1l5FVUKIJyQBigZQPVYJSQOt0Rxsx6vMNQe5K7N52PqGJDhODqWtmkPcBpKsgb0FFoN+xNaTZNFWrvFRTm0oQ7qdXHvw9BAj6FFWs2thXbwSq7Wxlo1cIoxpllBYwms1TyUq9HbudUM/SDGDpwArympMJ0MFJ5pmpI66XebRrpYLEzTY9RKlCMYgmvnJpLmfSSdpsc05hwYAZ1z5mEeFoC7LQBvBJdZmEUeo/EAAAhWW+hYrrc5xixS0E96kszYj008tyfGoF0iFZVoOf4qewV1oe7mGJPiLMiBkHVxucmLdAmYB+ngpZbg6ks8hafCu1GsRe/eiNEplTDviGnzXZJGl5CTvGbF2EFjHrMC5i3Y+Tkhi2w8T4UtSMNMplKb7+xt6GG8e2pKc4ypSSBaLRCJbetapkvAHLSgLrmShd/XNSEHbSXXPQvTvL7BNYpaQg/lsGn6nGv+PMlZ7w8X45Ee6JSUhTvUfq+g5AB4WeSxnJRULNzsvZJnAQgSV5YCyuVShmHeK2H79y9b1UoiXrDSHstj1oUEOPUlX635WUrjpcRj3FvWF+1dF95aj7WUvvQ7v5aB5DwmZQ7/lFjtF+s9pKqJ0S/cpQRxE60h1USslGArod3EtD8stD8uastvAQYAopE2BNuF2ZQAAAAASUVORK5CYII=",
        "clove-export:BottomBarLeftView:16": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAoAQMAAAAFeAI0AAAAA1BMVEVFRELd7NhMAAAAFUlEQVR4Xq3AgQAAAACAoP2pl6iwAQBQAAEHjYKlAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("BottomBarLeftView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const BottomBarLeftView: FC<BottomBarLeftViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-bottom-bar-left-view ${ className }` }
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
