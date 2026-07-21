/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type InventoryViewSlot = "achievements_score_container" | "ACTIVE_BADGE_ITEM_GRID" | "active_items" | "badge_desc_bg_box" | "badge_image" | "BADGE_ITEM_GRID" | "badgeDescription" | "badgeDetailsList" | "badgeName" | "badgeOwnerCount" | "badgeRarity" | "badgeRarityBorder" | "badgeRarityTag" | "badges" | "BLEND_INVERT" | "BLEND_SUBTRACT" | "bot_description" | "bot_name" | "bots" | "buyrenteditem_btn" | "clear_filter_button" | "collectibles" | "contentArea" | "descriptionArea" | "download_image" | "empty_container" | "extendrent_btn" | "filter" | "filter.options" | "filter.rarity" | "FIT:inventory.furni.buyrenteditem" | "FIT:inventory.furni.extendrent" | "FIT:inventory.furni.gotoroom" | "FIT:inventory.furni.placetoroom" | "furni" | "furni_description" | "furni_extra" | "FURNI_ITEM_GRID" | "furni_name" | "furni_preview_region" | "furni_preview_widget" | "goto_room_btn" | "grid" | "grid_container" | "icons_element_list" | "image" | "inactive_items" | "inventory_empty_description" | "inventory_empty_title" | "inventoryBase" | "item_grid" | "item_grid_pages" | "items.shown" | "loading_container" | "myBadgesTitle" | "nextItemButton" | "nft_image" | "nft_info" | "nft_name" | "nft_type" | "NUMBER,COUNT" | "offer_options" | "offertotrade_btn" | "offertotrade_cnt" | "open_catalog_btn" | "options_container" | "PAGE" | "pets" | "place_button" | "placeinroom_btn" | "placement.options" | "preview_container" | "preview_description" | "preview_element_list" | "preview_image" | "preview_info" | "preview_text" | "rarity_item_overlay_widget" | "recyclable_icon" | "recyclable_info_region" | "recyclable_number" | "rentables" | "score_description_border" | "score_description_text" | "sell_btn" | "spacer" | "subContentArea" | "tabs" | "top_content" | "TOP_CONTENT" | "tradeable_icon" | "tradeable_info_region" | "tradeable_number" | "unique_limited_item_overlay_widget" | "use_btn" | "viewItemButton" | "wearBadge_button" | "wearingTitle";

export interface InventoryViewProps
{
    className?: string;
    slots?: Partial<Record<InventoryViewSlot, ReactNode>>;
    visibility?: Partial<Record<InventoryViewSlot, boolean>>;
    captions?: Partial<Record<InventoryViewSlot, string>>;
    itemListOrder?: Partial<Record<InventoryViewSlot, InventoryViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "inventory",
    "width": 490,
    "height": 342,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "490",
                "height": "342",
                "params": "98305",
                "style": "3",
                "name": "inventoryBase",
                "caption": "%24%7Binventory.title%7D",
                "color": "0xff418db0",
                "width_min": "490",
                "width_max": "490",
                "height_min": "300"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "35",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "6",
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
                        "width": "478",
                        "height": "301",
                        "params": "2064",
                        "style": "3",
                        "name": "top_content",
                        "tags": "TOP_CONTENT"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "tab_context",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "478",
                                "height": "301",
                                "params": "2064",
                                "style": "3",
                                "name": "tabs",
                                "caption": "Inventory"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "107",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "furni",
                                        "caption": "%24%7Binventory.furni%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "107",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.furni%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "107",
                                        "y": "0",
                                        "width": "87",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "collectibles",
                                        "caption": "%24%7Binventory.collectibles%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.1.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "87",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.collectibles%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.2",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "194",
                                        "y": "0",
                                        "width": "131",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "rentables",
                                        "caption": "%24%7Binventory.rentables%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.2.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "131",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.rentables%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.3",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "325",
                                        "y": "0",
                                        "width": "155",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "pets",
                                        "caption": "%24%7Binventory.furni.tab.pets%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.3.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "155",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.furni.tab.pets%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.4",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "480",
                                        "y": "0",
                                        "width": "64",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "badges",
                                        "caption": "%24%7Binventory.badges%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.4.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "64",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.badges%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.5",
                                    "type": "tab_container_button",
                                    "attributes": {
                                        "x": "544",
                                        "y": "0",
                                        "width": "105",
                                        "height": "34",
                                        "params": "147473",
                                        "style": "3",
                                        "name": "bots",
                                        "caption": "%24%7Binventory.bots%7D"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.5.0",
                                            "type": "label",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "105",
                                                "height": "34",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Binventory.bots%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "margin_left",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_top",
                                                    "value": "7",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "10",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "10",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "id": "0.0.1",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "20",
                                "width": "478",
                                "height": "278",
                                "params": "2064",
                                "style": "3",
                                "name": "empty_container",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "46",
                                        "y": "42",
                                        "width": "180",
                                        "height": "180",
                                        "params": "16",
                                        "style": "3",
                                        "name": "image"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:InventoryView:0",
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
                                    "id": "0.0.1.1",
                                    "type": "itemlist_vertical",
                                    "attributes": {
                                        "x": "287",
                                        "y": "64",
                                        "width": "176",
                                        "height": "154",
                                        "params": "16",
                                        "style": "3"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "5",
                                            "type": "int"
                                        }
                                    ],
                                    "children": [
                                        {
                                            "id": "0.0.1.1.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "176",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "name": "inventory_empty_title",
                                                "caption": "%24%7Binventory.empty.title%7D",
                                                "tags": "furni_description"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xdd0000",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "il_heading_2",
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
                                            "id": "0.0.1.1.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "22",
                                                "width": "176",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "name": "inventory_empty_description",
                                                "caption": "%24%7Binventory.empty.desc%7D",
                                                "tags": "furni_description"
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.2",
                                    "type": "button",
                                    "attributes": {
                                        "x": "241",
                                        "y": "225",
                                        "width": "149",
                                        "height": "51",
                                        "params": "918545",
                                        "style": "3",
                                        "name": "open_catalog_btn",
                                        "caption": "%24%7Binventory.open.catalog%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_shiny_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.0.2",
                            "type": "container",
                            "attributes": {
                                "x": "6",
                                "y": "27",
                                "width": "264",
                                "height": "268",
                                "params": "2064",
                                "style": "3",
                                "name": "loading_container",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.2.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "264",
                                        "height": "268",
                                        "params": "16",
                                        "style": "3",
                                        "name": "download_image"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:InventoryView:1",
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
                            "id": "0.0.3",
                            "type": "container",
                            "attributes": {
                                "x": "5",
                                "y": "35",
                                "width": "468",
                                "height": "261",
                                "params": "2064",
                                "style": "4",
                                "name": "contentArea"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.3.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "468",
                                        "height": "261",
                                        "params": "2064",
                                        "style": "3",
                                        "name": "furni",
                                        "visible": "false"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.0.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "468",
                                                "height": "25",
                                                "params": "16",
                                                "style": "3",
                                                "name": "options_container",
                                                "color": "0x0cacaca"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.0.0.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "3",
                                                        "width": "139",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.0.0.0.0",
                                                            "type": "input",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "2",
                                                                "width": "122",
                                                                "height": "15",
                                                                "params": "1",
                                                                "style": "3",
                                                                "name": "filter",
                                                                "width_min": "60"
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
                                                            "id": "0.0.3.0.0.0.1",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "120",
                                                                "y": "0",
                                                                "width": "20",
                                                                "height": "20",
                                                                "params": "17",
                                                                "style": "3",
                                                                "name": "clear_filter_button",
                                                                "visible": "false",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.0.0.0.1.0",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "20",
                                                                        "height": "20",
                                                                        "params": "16",
                                                                        "style": "3"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:2",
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
                                                    "id": "0.0.3.0.0.1",
                                                    "type": "dropmenu",
                                                    "attributes": {
                                                        "x": "150",
                                                        "y": "2",
                                                        "width": "119",
                                                        "height": "21",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "filter.options"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.0.2",
                                                    "type": "dropmenu",
                                                    "attributes": {
                                                        "x": "274",
                                                        "y": "2",
                                                        "width": "119",
                                                        "height": "21",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "placement.options"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.0.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "27",
                                                "width": "284",
                                                "height": "231",
                                                "params": "2064",
                                                "style": "3",
                                                "name": "grid_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.0.1.0",
                                                    "type": "scrollable_itemgrid_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "284",
                                                        "height": "221",
                                                        "params": "2065",
                                                        "style": "3",
                                                        "name": "item_grid",
                                                        "tags": "FURNI_ITEM_GRID"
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
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.1.1",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "220",
                                                        "width": "280",
                                                        "height": "10",
                                                        "params": "1040",
                                                        "style": "3",
                                                        "name": "item_grid_pages"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "2",
                                                            "type": "int"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.0.1.1.0",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "8",
                                                                "height": "14",
                                                                "params": "147473",
                                                                "style": "3",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.0.1.1.0.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "8",
                                                                        "height": "14",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "caption": "0",
                                                                        "tags": "PAGE"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "auto_size",
                                                                            "value": "left",
                                                                            "type": "String"
                                                                        },
                                                                        {
                                                                            "key": "text_style",
                                                                            "value": "il_small",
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
                                                    "id": "0.0.3.0.1.2",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "185",
                                                        "y": "217",
                                                        "width": "98",
                                                        "height": "17",
                                                        "params": "263184",
                                                        "style": "3",
                                                        "name": "items.shown",
                                                        "caption": "Items%20shown%3A%20x/y"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_color",
                                                            "value": "0x777777",
                                                            "type": "hex"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.0.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "290",
                                                "y": "27",
                                                "width": "180",
                                                "height": "237",
                                                "params": "2064",
                                                "style": "3",
                                                "name": "preview_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.0.2.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "0",
                                                        "width": "170",
                                                        "height": "130",
                                                        "params": "18577",
                                                        "style": "3",
                                                        "name": "furni_preview_region",
                                                        "treshold": "0",
                                                        "height_min": "50"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.2.1",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "0",
                                                        "width": "170",
                                                        "height": "130",
                                                        "params": "2192",
                                                        "style": "3",
                                                        "name": "furni_preview_widget",
                                                        "height_min": "50"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "room_previewer",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.2.2",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "-31",
                                                        "width": "180",
                                                        "height": "266",
                                                        "params": "1049728",
                                                        "style": "3",
                                                        "name": "preview_element_list"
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
                                                            "id": "0.0.3.0.2.2.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "190",
                                                                "height": "17",
                                                                "params": "786576",
                                                                "style": "3",
                                                                "name": "furni_name",
                                                                "caption": "name",
                                                                "tags": "furni_name",
                                                                "width_min": "190",
                                                                "width_max": "190"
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
                                                                    "key": "word_wrap",
                                                                    "value": "true",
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
                                                            "id": "0.0.3.0.2.2.1",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "18",
                                                                "width": "190",
                                                                "height": "30",
                                                                "params": "144",
                                                                "style": "3",
                                                                "name": "furni_description",
                                                                "caption": "description%20lakjdsf%20lkjas%20dflkjalkjasdflkja%20sdlfkj%20asdf",
                                                                "tags": "furni_description",
                                                                "width_min": "190",
                                                                "width_max": "190",
                                                                "height_max": "45"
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
                                                            "id": "0.0.3.0.2.2.2",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "49",
                                                                "width": "190",
                                                                "height": "17",
                                                                "params": "144",
                                                                "style": "3",
                                                                "name": "furni_extra",
                                                                "caption": "extra",
                                                                "tags": "furni_extra",
                                                                "width_min": "190",
                                                                "width_max": "190"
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
                                                            "id": "0.0.3.0.2.2.3",
                                                            "type": "container",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "67",
                                                                "width": "30",
                                                                "height": "12",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "spacer"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.3.0.2.2.4",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "80",
                                                                "width": "180",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "placeinroom_btn",
                                                                "caption": "%24%7Binventory.furni.placetoroom%7D",
                                                                "tags": "FIT%3Ainventory.furni.placetoroom"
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
                                                            "id": "0.0.3.0.2.2.5",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "103",
                                                                "width": "165",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "goto_room_btn",
                                                                "caption": "%24%7Binventory.furni.gotoroom%7D",
                                                                "tags": "FIT%3Ainventory.furni.gotoroom"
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
                                                            "id": "0.0.3.0.2.2.6",
                                                            "type": "input",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "126",
                                                                "width": "50",
                                                                "height": "19",
                                                                "params": "1",
                                                                "style": "3",
                                                                "name": "offertotrade_cnt",
                                                                "caption": "1",
                                                                "background": "true",
                                                                "width_min": "50",
                                                                "width_max": "50"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "always_show_selection",
                                                                    "value": "true",
                                                                    "type": "Boolean"
                                                                },
                                                                {
                                                                    "key": "border",
                                                                    "value": "true",
                                                                    "type": "Boolean"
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
                                                            "id": "0.0.3.0.2.2.7",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "146",
                                                                "width": "148",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "offertotrade_btn",
                                                                "caption": "%24%7Binventory.trading.offer%7D",
                                                                "width_min": "60"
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
                                                            "id": "0.0.3.0.2.2.8",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "169",
                                                                "width": "167",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "sell_btn",
                                                                "caption": "%24%7Binventory.marketplace.sell%7D"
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
                                                            "id": "0.0.3.0.2.2.9",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "192",
                                                                "width": "125",
                                                                "height": "28",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "use_btn",
                                                                "caption": "%24%7Binventory.furni.use%7D"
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
                                                            "id": "0.0.3.0.2.2.10",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "221",
                                                                "width": "168",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "extendrent_btn",
                                                                "caption": "%24%7Binventory.furni.extendrent%7D",
                                                                "tags": "FIT%3Ainventory.furni.extendrent"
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
                                                            "id": "0.0.3.0.2.2.11",
                                                            "type": "button",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "244",
                                                                "width": "189",
                                                                "height": "22",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "buyrenteditem_btn",
                                                                "caption": "%24%7Binventory.furni.buyrenteditem%7D",
                                                                "tags": "FIT%3Ainventory.furni.buyrenteditem"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "text_style",
                                                                    "value": "button_shiny_regular",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.3.0.2.3",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "52",
                                                        "height": "34",
                                                        "params": "0",
                                                        "style": "3",
                                                        "name": "icons_element_list"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.0.2.3.0",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "52",
                                                                "height": "16",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "tradeable_info_region",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "tool_tip_caption",
                                                                    "value": "%24%7Binventory.furni.preview.tradeable_amount%7D",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.0.2.3.0.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "33",
                                                                        "y": "1",
                                                                        "width": "4",
                                                                        "height": "4",
                                                                        "params": "0",
                                                                        "style": "3",
                                                                        "name": "tradeable_number",
                                                                        "tags": "NUMBER%2CCOUNT"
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
                                                                    "id": "0.0.3.0.2.3.0.1",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "40",
                                                                        "height": "16",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "name": "tradeable_icon"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:3",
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
                                                            "id": "0.0.3.0.2.3.1",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "16",
                                                                "width": "52",
                                                                "height": "16",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "recyclable_info_region",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "tool_tip_caption",
                                                                    "value": "%24%7Binventory.furni.preview.recyclable_amount%7D",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.0.2.3.1.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "18",
                                                                        "y": "1",
                                                                        "width": "4",
                                                                        "height": "4",
                                                                        "params": "0",
                                                                        "style": "3",
                                                                        "name": "recyclable_number",
                                                                        "tags": "NUMBER%2CCOUNT"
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
                                                                    "id": "0.0.3.0.2.3.1.1",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "28",
                                                                        "height": "16",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "name": "recyclable_icon"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:4",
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
                                                    "id": "0.0.3.0.2.4",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "121",
                                                        "y": "5",
                                                        "width": "36",
                                                        "height": "30",
                                                        "params": "64",
                                                        "style": "3",
                                                        "name": "rarity_item_overlay_widget"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "rarity_item_overlay_preview",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.2.5",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "119",
                                                        "y": "4",
                                                        "width": "40",
                                                        "height": "40",
                                                        "params": "64",
                                                        "style": "3",
                                                        "name": "unique_limited_item_overlay_widget"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "limited_item_overlay_preview",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.0.2.6",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "33",
                                                        "y": "5",
                                                        "width": "131",
                                                        "height": "23",
                                                        "params": "393217",
                                                        "style": "3",
                                                        "name": "nextItemButton",
                                                        "caption": "%24%7Binventory.furni.next%7D"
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
                                                    "id": "0.0.3.0.2.7",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "33",
                                                        "y": "31",
                                                        "width": "131",
                                                        "height": "23",
                                                        "params": "393217",
                                                        "style": "3",
                                                        "name": "viewItemButton",
                                                        "caption": "%24%7Binventory.furni.view%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "button_shiny_regular",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.3.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "468",
                                        "height": "261",
                                        "params": "2064",
                                        "style": "3",
                                        "name": "collectibles",
                                        "visible": "false"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.1.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "468",
                                                "height": "25",
                                                "params": "16",
                                                "style": "3",
                                                "name": "options_container",
                                                "color": "0x0cacaca"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.1.0.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "3",
                                                        "width": "139",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.1.0.0.0",
                                                            "type": "input",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "2",
                                                                "width": "120",
                                                                "height": "15",
                                                                "params": "1",
                                                                "style": "3",
                                                                "name": "filter",
                                                                "width_min": "60"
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
                                                            "id": "0.0.3.1.0.0.1",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "120",
                                                                "y": "0",
                                                                "width": "20",
                                                                "height": "20",
                                                                "params": "17",
                                                                "style": "3",
                                                                "name": "clear_filter_button",
                                                                "visible": "false",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.1.0.0.1.0",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "20",
                                                                        "height": "20",
                                                                        "params": "16",
                                                                        "style": "3"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:5",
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
                                                    "id": "0.0.3.1.0.1",
                                                    "type": "dropmenu",
                                                    "attributes": {
                                                        "x": "150",
                                                        "y": "2",
                                                        "width": "119",
                                                        "height": "21",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "filter.options"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.1.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "27",
                                                "width": "284",
                                                "height": "231",
                                                "params": "2064",
                                                "style": "3",
                                                "name": "grid_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.1.1.0",
                                                    "type": "scrollable_itemgrid_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "284",
                                                        "height": "221",
                                                        "params": "2065",
                                                        "style": "3",
                                                        "name": "item_grid",
                                                        "tags": "FURNI_ITEM_GRID"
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
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.1.1.1",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "220",
                                                        "width": "280",
                                                        "height": "10",
                                                        "params": "1040",
                                                        "style": "3",
                                                        "name": "item_grid_pages"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "2",
                                                            "type": "int"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.1.1.1.0",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "8",
                                                                "height": "14",
                                                                "params": "147473",
                                                                "style": "3",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.1.1.1.0.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "8",
                                                                        "height": "14",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "caption": "0",
                                                                        "tags": "PAGE"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "auto_size",
                                                                            "value": "left",
                                                                            "type": "String"
                                                                        },
                                                                        {
                                                                            "key": "text_style",
                                                                            "value": "il_small",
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
                                                    "id": "0.0.3.1.1.2",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "185",
                                                        "y": "217",
                                                        "width": "98",
                                                        "height": "17",
                                                        "params": "263184",
                                                        "style": "3",
                                                        "name": "items.shown",
                                                        "caption": "Items%20shown%3A%20x/y",
                                                        "visible": "false"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_color",
                                                            "value": "0x777777",
                                                            "type": "hex"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.1.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "290",
                                                "y": "27",
                                                "width": "180",
                                                "height": "237",
                                                "params": "2064",
                                                "style": "3",
                                                "name": "preview_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.1.2.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "5",
                                                        "width": "175",
                                                        "height": "188",
                                                        "params": "16",
                                                        "style": "2",
                                                        "color": "0x0d8d8d8"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.1.2.0.0",
                                                            "type": "itemlist_vertical",
                                                            "attributes": {
                                                                "x": "5",
                                                                "y": "5",
                                                                "width": "170",
                                                                "height": "35",
                                                                "params": "128",
                                                                "style": "3",
                                                                "name": "nft_info"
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
                                                                    "id": "0.0.3.1.2.0.0.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "190",
                                                                        "height": "17",
                                                                        "params": "786576",
                                                                        "style": "3",
                                                                        "name": "nft_name",
                                                                        "caption": "name%20",
                                                                        "tags": "furni_name",
                                                                        "width_min": "190",
                                                                        "width_max": "190"
                                                                    },
                                                                    "variables": [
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
                                                                    "id": "0.0.3.1.2.0.0.1",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "18",
                                                                        "width": "190",
                                                                        "height": "17",
                                                                        "params": "144",
                                                                        "style": "3",
                                                                        "name": "nft_type",
                                                                        "caption": "Type%3A%20furni%20fdgfgdf",
                                                                        "tags": "furni_description",
                                                                        "width_min": "190",
                                                                        "width_max": "190",
                                                                        "height_max": "45"
                                                                    },
                                                                    "variables": [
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
                                                                }
                                                            ]
                                                        },
                                                        {
                                                            "id": "0.0.3.1.2.0.1",
                                                            "type": "widget",
                                                            "attributes": {
                                                                "x": "2",
                                                                "y": "45",
                                                                "width": "170",
                                                                "height": "110",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "nft_image"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "widget_type",
                                                                    "value": "product_image",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.3.1.2.0.2",
                                                            "type": "itemlist_horizontal",
                                                            "attributes": {
                                                                "x": "-18",
                                                                "y": "160",
                                                                "width": "188",
                                                                "height": "28",
                                                                "params": "409744",
                                                                "style": "3",
                                                                "name": "offer_options"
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
                                                                    "id": "0.0.3.1.2.0.2.0",
                                                                    "type": "input",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "1",
                                                                        "width": "30",
                                                                        "height": "19",
                                                                        "params": "262145",
                                                                        "style": "3",
                                                                        "name": "offertotrade_cnt",
                                                                        "caption": "1",
                                                                        "background": "true",
                                                                        "width_min": "30",
                                                                        "width_max": "30"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "always_show_selection",
                                                                            "value": "true",
                                                                            "type": "Boolean"
                                                                        },
                                                                        {
                                                                            "key": "border",
                                                                            "value": "true",
                                                                            "type": "Boolean"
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
                                                                    "id": "0.0.3.1.2.0.2.1",
                                                                    "type": "button",
                                                                    "attributes": {
                                                                        "x": "40",
                                                                        "y": "0",
                                                                        "width": "148",
                                                                        "height": "22",
                                                                        "params": "393233",
                                                                        "style": "3",
                                                                        "name": "offertotrade_btn",
                                                                        "caption": "%24%7Binventory.trading.offer%7D",
                                                                        "width_min": "60"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "text_style",
                                                                            "value": "button_shiny_regular",
                                                                            "type": "String"
                                                                        }
                                                                    ],
                                                                    "children": []
                                                                }
                                                            ]
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.3.1.2.1",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "52",
                                                        "height": "34",
                                                        "params": "0",
                                                        "style": "3",
                                                        "name": "icons_element_list"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.1.2.1.0",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "52",
                                                                "height": "16",
                                                                "params": "131089",
                                                                "style": "3",
                                                                "name": "tradeable_info_region",
                                                                "visible": "false",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "tool_tip_caption",
                                                                    "value": "%24%7Binventory.furni.preview.tradeable_amount%7D",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.1.2.1.0.0",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "33",
                                                                        "y": "1",
                                                                        "width": "4",
                                                                        "height": "4",
                                                                        "params": "0",
                                                                        "style": "3",
                                                                        "name": "tradeable_number",
                                                                        "tags": "NUMBER%2CCOUNT"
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
                                                                    "id": "0.0.3.1.2.1.0.1",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "40",
                                                                        "height": "16",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "name": "tradeable_icon"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:6",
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
                                                    "id": "0.0.3.1.2.2",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "121",
                                                        "y": "5",
                                                        "width": "36",
                                                        "height": "30",
                                                        "params": "64",
                                                        "style": "3",
                                                        "name": "rarity_item_overlay_widget",
                                                        "visible": "false"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "rarity_item_overlay_preview",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.1.2.3",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "119",
                                                        "y": "4",
                                                        "width": "40",
                                                        "height": "40",
                                                        "params": "64",
                                                        "style": "3",
                                                        "name": "unique_limited_item_overlay_widget",
                                                        "visible": "false"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "limited_item_overlay_preview",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.1.2.4",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "33",
                                                        "y": "5",
                                                        "width": "131",
                                                        "height": "23",
                                                        "params": "393217",
                                                        "style": "3",
                                                        "name": "nextItemButton",
                                                        "caption": "%24%7Binventory.furni.next%7D",
                                                        "visible": "false"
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
                                                    "id": "0.0.3.1.2.5",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "33",
                                                        "y": "31",
                                                        "width": "131",
                                                        "height": "23",
                                                        "params": "393217",
                                                        "style": "3",
                                                        "name": "viewItemButton",
                                                        "caption": "%24%7Binventory.furni.view%7D",
                                                        "visible": "false"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "button_shiny_regular",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.3.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "468",
                                        "height": "261",
                                        "params": "2064",
                                        "style": "3",
                                        "name": "pets",
                                        "visible": "false"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.2.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "468",
                                                "height": "25",
                                                "params": "16",
                                                "style": "3",
                                                "name": "options_container",
                                                "color": "0x0cacaca"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.2.0.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "3",
                                                        "width": "139",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.2.0.0.0",
                                                            "type": "input",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "2",
                                                                "width": "122",
                                                                "height": "15",
                                                                "params": "1",
                                                                "style": "3",
                                                                "name": "filter",
                                                                "width_min": "60"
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
                                                            "id": "0.0.3.2.0.0.1",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "120",
                                                                "y": "0",
                                                                "width": "20",
                                                                "height": "20",
                                                                "params": "17",
                                                                "style": "3",
                                                                "name": "clear_filter_button",
                                                                "visible": "false",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.2.0.0.1.0",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "20",
                                                                        "height": "20",
                                                                        "params": "16",
                                                                        "style": "3"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:7",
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
                                                    "id": "0.0.3.2.0.1",
                                                    "type": "dropmenu",
                                                    "attributes": {
                                                        "x": "150",
                                                        "y": "2",
                                                        "width": "119",
                                                        "height": "21",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "filter.options"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.2.1",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "27",
                                                "width": "274",
                                                "height": "231",
                                                "params": "2065",
                                                "style": "3",
                                                "name": "grid"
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
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.2.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "280",
                                                "y": "0",
                                                "width": "190",
                                                "height": "261",
                                                "params": "2128",
                                                "style": "3",
                                                "name": "preview_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.2.2.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "32",
                                                        "width": "66",
                                                        "height": "19",
                                                        "params": "144",
                                                        "style": "3",
                                                        "name": "preview_text",
                                                        "caption": "PetName"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_headline_small",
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
                                                    "id": "0.0.3.2.2.1",
                                                    "type": "bitmap",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "53",
                                                        "width": "150",
                                                        "height": "152",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "preview_image"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.2.2.2",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "205",
                                                        "width": "180",
                                                        "height": "17",
                                                        "params": "144",
                                                        "style": "3",
                                                        "name": "preview_description",
                                                        "caption": "Lorem%20ipsumlkj%20lj",
                                                        "width_max": "220"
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
                                                    "id": "0.0.3.2.2.3",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "200",
                                                        "width": "154",
                                                        "height": "29",
                                                        "params": "788496",
                                                        "style": "3",
                                                        "name": "preview_info",
                                                        "caption": "...",
                                                        "visible": "false"
                                                    },
                                                    "variables": [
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
                                                    "id": "0.0.3.2.2.4",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "229",
                                                        "width": "158",
                                                        "height": "28",
                                                        "params": "132113",
                                                        "style": "3",
                                                        "name": "place_button",
                                                        "caption": "%24%7Binventory.pets.placetoroom%7D",
                                                        "width_min": "158",
                                                        "width_max": "158"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "button_shiny_regular",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.2.3",
                                            "type": "dropmenu",
                                            "attributes": {
                                                "x": "274",
                                                "y": "2",
                                                "width": "119",
                                                "height": "21",
                                                "params": "17",
                                                "style": "0",
                                                "name": "filter.rarity"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.3.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "468",
                                        "height": "261",
                                        "params": "2064",
                                        "style": "3",
                                        "name": "bots",
                                        "visible": "false"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.3.0",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "274",
                                                "height": "256",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "grid"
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
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.3.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "280",
                                                "y": "0",
                                                "width": "190",
                                                "height": "261",
                                                "params": "2128",
                                                "style": "3",
                                                "name": "preview_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.3.1.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "67",
                                                        "height": "19",
                                                        "params": "3145744",
                                                        "style": "3",
                                                        "name": "bot_name",
                                                        "caption": "bot%20name"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_headline_small",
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
                                                    "id": "0.0.3.3.1.1",
                                                    "type": "bitmap",
                                                    "attributes": {
                                                        "x": "43",
                                                        "y": "24",
                                                        "width": "100",
                                                        "height": "150",
                                                        "params": "17",
                                                        "style": "3",
                                                        "name": "preview_image"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.3.1.2",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "174",
                                                        "width": "190",
                                                        "height": "45",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "bot_description"
                                                    },
                                                    "variables": [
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
                                                    "id": "0.0.3.3.1.3",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "225",
                                                        "width": "158",
                                                        "height": "28",
                                                        "params": "132113",
                                                        "style": "3",
                                                        "name": "place_button",
                                                        "caption": "%24%7Binventory.bot.placetoroom%7D",
                                                        "width_min": "158",
                                                        "width_max": "158"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "button_shiny_regular",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.3.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "468",
                                        "height": "261",
                                        "params": "2064",
                                        "style": "3",
                                        "name": "badges"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.3.4.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "468",
                                                "height": "25",
                                                "params": "16",
                                                "style": "3",
                                                "name": "options_container",
                                                "color": "0x0cacaca"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.4.0.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "4",
                                                        "y": "3",
                                                        "width": "139",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.4.0.0.0",
                                                            "type": "input",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "2",
                                                                "width": "122",
                                                                "height": "15",
                                                                "params": "1",
                                                                "style": "3",
                                                                "name": "filter",
                                                                "width_min": "60"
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
                                                            "id": "0.0.3.4.0.0.1",
                                                            "type": "region",
                                                            "attributes": {
                                                                "x": "120",
                                                                "y": "0",
                                                                "width": "20",
                                                                "height": "20",
                                                                "params": "17",
                                                                "style": "3",
                                                                "name": "clear_filter_button",
                                                                "treshold": "0"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.4.0.0.1.0",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "20",
                                                                        "height": "20",
                                                                        "params": "16",
                                                                        "style": "3"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "clove-export:InventoryView:8",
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
                                                    "id": "0.0.3.4.0.1",
                                                    "type": "dropmenu",
                                                    "attributes": {
                                                        "x": "150",
                                                        "y": "2",
                                                        "width": "119",
                                                        "height": "21",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "filter.options"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.4.1",
                                            "type": "dropmenu",
                                            "attributes": {
                                                "x": "274",
                                                "y": "2",
                                                "width": "119",
                                                "height": "21",
                                                "params": "17",
                                                "style": "0",
                                                "name": "filter.rarity"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.4.2",
                                            "type": "scrollable_itemgrid_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "27",
                                                "width": "328",
                                                "height": "143",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "inactive_items",
                                                "tags": "BADGE_ITEM_GRID"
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
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.4.3",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "0",
                                                "y": "170",
                                                "width": "328",
                                                "height": "10",
                                                "params": "1040",
                                                "style": "3",
                                                "name": "item_grid_pages"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "2",
                                                    "type": "int"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.3.4.3.0",
                                                    "type": "region",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "8",
                                                        "height": "14",
                                                        "params": "147473",
                                                        "style": "3",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.4.3.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "8",
                                                                "height": "14",
                                                                "params": "16",
                                                                "style": "3",
                                                                "caption": "0",
                                                                "tags": "PAGE"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "text_style",
                                                                    "value": "il_small",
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
                                            "id": "0.0.3.4.4",
                                            "type": "itemgrid_vertical",
                                            "attributes": {
                                                "x": "335",
                                                "y": "58",
                                                "width": "135",
                                                "height": "120",
                                                "params": "2129",
                                                "style": "3",
                                                "name": "active_items",
                                                "tags": "ACTIVE_BADGE_ITEM_GRID"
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
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.3.4.5",
                                            "type": "text",
                                            "attributes": {
                                                "x": "20",
                                                "y": "-3",
                                                "width": "285",
                                                "height": "19",
                                                "params": "16",
                                                "style": "3",
                                                "name": "myBadgesTitle",
                                                "caption": "%24%7Binventory.badges.inactivebadges%7D",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_headline_small",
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
                                            "id": "0.0.3.4.6",
                                            "type": "text",
                                            "attributes": {
                                                "x": "330",
                                                "y": "32",
                                                "width": "134",
                                                "height": "19",
                                                "params": "80",
                                                "style": "3",
                                                "name": "wearingTitle",
                                                "caption": "%24%7Binventory.badges.activebadges%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_headline_small",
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
                                            "id": "0.0.3.4.7",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "184",
                                                "width": "468",
                                                "height": "78",
                                                "params": "1168",
                                                "style": "3",
                                                "name": "descriptionArea"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.4.7.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "468",
                                                        "height": "78",
                                                        "params": "2192",
                                                        "style": "3",
                                                        "name": "badge_desc_bg_box"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.3.4.7.1",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "9",
                                                        "y": "14",
                                                        "width": "50",
                                                        "height": "50",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "badge_image"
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
                                                    "id": "0.0.3.4.7.2",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "63",
                                                        "y": "3",
                                                        "width": "271",
                                                        "height": "39",
                                                        "params": "0",
                                                        "style": "3",
                                                        "name": "badgeDetailsList"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "2",
                                                            "type": "int"
                                                        },
                                                        {
                                                            "key": "resize_on_item_update",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.4.7.2.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "211",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "badgeName",
                                                                "caption": "%24%7Binventory.badges.defaultdescription%7D"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "font_size",
                                                                    "value": "12",
                                                                    "type": "uint"
                                                                },
                                                                {
                                                                    "key": "text_style",
                                                                    "value": "u_headline_small",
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
                                                            "id": "0.0.3.4.7.2.1",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "17",
                                                                "width": "271",
                                                                "height": "4",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "badgeDescription",
                                                                "visible": "false",
                                                                "height_max": "28"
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
                                                                    "key": "overflow_replace",
                                                                    "value": "...",
                                                                    "type": "String"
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
                                                            "id": "0.0.3.4.7.2.2",
                                                            "type": "itemlist_horizontal",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "19",
                                                                "width": "-5",
                                                                "height": "20",
                                                                "params": "16",
                                                                "style": "3"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "spacing",
                                                                    "value": "5",
                                                                    "type": "int"
                                                                },
                                                                {
                                                                    "key": "resize_on_item_update",
                                                                    "value": "true",
                                                                    "type": "Boolean"
                                                                }
                                                            ],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.3.4.7.2.2.0",
                                                                    "type": "border",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "0",
                                                                        "width": "92",
                                                                        "height": "17",
                                                                        "params": "16",
                                                                        "style": "2",
                                                                        "name": "badgeRarityTag",
                                                                        "color": "0x0cccccc",
                                                                        "visible": "false"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.0.3.4.7.2.2.0.0",
                                                                            "type": "text",
                                                                            "attributes": {
                                                                                "x": "5",
                                                                                "y": "2",
                                                                                "width": "81",
                                                                                "height": "13",
                                                                                "params": "4194320",
                                                                                "style": "3",
                                                                                "name": "badgeRarityBorder",
                                                                                "caption": "Unique%20badge",
                                                                                "tags": "BLEND_SUBTRACT"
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
                                                                            "id": "0.0.3.4.7.2.2.0.1",
                                                                            "type": "text",
                                                                            "attributes": {
                                                                                "x": "5",
                                                                                "y": "2",
                                                                                "width": "81",
                                                                                "height": "13",
                                                                                "params": "16",
                                                                                "style": "3",
                                                                                "name": "badgeRarity",
                                                                                "caption": "Unique%20badge",
                                                                                "tags": "BLEND_INVERT"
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
                                                                    "id": "0.0.3.4.7.2.2.1",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "1",
                                                                        "width": "4",
                                                                        "height": "4",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "name": "badgeOwnerCount",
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
                                                                            "value": "0x555555",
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
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.3.4.7.3",
                                                    "type": "button",
                                                    "attributes": {
                                                        "x": "282",
                                                        "y": "40",
                                                        "width": "179",
                                                        "height": "28",
                                                        "params": "393297",
                                                        "style": "3",
                                                        "name": "wearBadge_button",
                                                        "caption": "%24%7Binventory.badges.wearbadge%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_style",
                                                            "value": "button_shiny_regular",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.3.4.8",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "239",
                                                "width": "468",
                                                "height": "24",
                                                "params": "1168",
                                                "style": "3",
                                                "name": "achievements_score_container",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.3.4.8.0",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "4",
                                                        "width": "468",
                                                        "height": "17",
                                                        "params": "144",
                                                        "style": "3",
                                                        "name": "score_description_border",
                                                        "color": "0x0428bb2",
                                                        "width_min": "368"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.3.4.8.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "468",
                                                                "height": "17",
                                                                "params": "3932240",
                                                                "style": "3",
                                                                "name": "score_description_text",
                                                                "caption": "%24%7Bachievements_score_description%7D"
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
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "301",
                        "width": "478",
                        "height": "1",
                        "params": "16",
                        "style": "3",
                        "name": "subContentArea",
                        "caption": "%24%7Binventory.title%7D"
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
        "clove-export:InventoryView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIMAAAC3CAMAAAAGqB3vAAADAFBMVEX///+ZMwDdZ/+3lSSiej7/r//DlHKcp67+8J+YiWpx9P9valnLcRKkNf9bW1tUkwE7JRr91Gru7u5m1f9iWUk2bf97sOwARQEz//8VGBYEZ3b//WdmMAN/maf/zMxQp//+y1jJrHyAc1r/+6pfgZH713WF//9xcnJGSTJYxP/fspozmcz2cDD//U9uSy0sbI//zAA6ODr//3hHj/8iIiFmZmWn//+BQB0mVGn/5GImTABvmsmZZgGzrqSd0f+ybwxP/////4mghV9IbwA2YAEzMy3ExMT9zGWPbS2Vp597Wzy8rIo7irKvrP9vioyZmWb9r0xcOCdJQz7/iDullXbQkyyUnoqZmZmFhHj2vEX/lP+Sl5a1kme7noy6ND4NV06LoK9rTD6Jm5scOf9XaVdrbG0QOgHswQAuMy1odXqax/L+wFKpjmj/nEVmaWrw8/vJpwD/vf9AQUFyJv/j4diuqrXmrwDShBni3un/zDPtlC3/mQDT09PyvyZ4gH3u0B7UyKempqaBbBtPmqnMZgDd2tF7eG+bgiG/u7aqqqqVTQz/zJlubGT0xYHZsh5mmWb/1zbrxjLV2NdycGiFhYXMAAAzZjPx3x+9WE5mZjOJgmPX1MySV1P17CB/fHODaQufn5/z/P6DiofYti4SERB3SjVQJQ/IckahWDT+6ZbMzGbx0jzz1wCLUgVmzJnMmQHj4sefVS3wzQDZojxgaHDbYim1tbWtqaDrs0WqvbX+4oj+4HvUqk7tw2bCmkrAmxhXVk3pqTmuZS67i1HMzJn33YfH29LJcAt3d3e5izjTtwDi7e1SQQT/Qx0sKSeiz7rp3JTawETLhx7poyiikTnngx310zEigrHcxgBvdmq8exZNcH2bahuhkoEYTSAcHByahnN/gWM/cWhQUVGIiIb/pULqynr/+8WaiVgapP/MzMyziwYAAADx8fEBAQGvr6/X9vn/+fZAZXXd3d1TosgjMTelvL+6urqRu9M/kLUvMjT///9DgZ52tdOttLWNjY3cHeSOAAAAAXRSTlMAQObYZgAAEg1JREFUeF7c08kOwzAIBND+/7eC1yVJd6aicg5WbwipY3x/GsHl/xMk3oImCc6CBxJ8BQ3pzoI7DN4CGJwF+N1bAIOTYFdBKaV1J0FWQc0wuAjq/hGkZ7Y2ENFPQRLDZmsgZhaFzHkTpwCGrRoaiIjxGUOnW5gCGHQfDDu4RUheUMxrnIKk+2DegbwYORwLwRhqsOqAtQMgmK/HQjB7MO7ga1gIjAxvWuympY0oiuNwwUARYUJdODSQxQQhUBexi9lMYBZ3huBCLJRSCq0kiAQMrkKWDVj8Ci4kuJB+kn6CbksJkba66OKGUdNWal/nxExPMnfiyUznDH6Ah9/854iqDQKDIkADdwNPejcGRYAG7gZAAIMqwE1yNwACGM7PDw/DAuzA2sB/AsPRUUiAt5q1AbgCgyqAW90HA3uDwKAKoMMADKwN0ACCiE0OoANvg7k2dlhdDQuwA1cDENTHDGtr6iKwA1eDuuuiIXqTfejA2MCyHDSoAuzA1eDScVzLqreJTQZ7YGhQ1uuWk3UsCwxT72TQgaNB2db1rJPNuriHqXcSOjA0sH2C7mb9NRCbxA5pN/AJ8FSxA3UnU22AAj2Xc100EHeSoQEIclUHDCnfyTgNhoYqGNK5k0j44cnbGpw1dH27DgJ4Vlb299tz/fTuJGaIbrAAETY/nSx8UARp3smh4E9kg/n8C59w/EYUjBEABWneyZEgosHuliFqtp3/XNg2eoogxTsZCLxwg7z41RDCzh93Ch+N7ldFkMKdRMONwJtskF+yxdJdYXeevO8IY3llQvDqJQDSuJNo8HzFRIOtJdsWNaMnXj8zNh91RUigefQmL57HNkgPG4DAto2aEKUdo1T6ubsRFoCD2OTVILZhssHIsLFu+AXOehECj9zkRWxD0ODpSKDrOz0xL3AHioDaZALDuGB4lR+I7nLoHqCA2GRSQ3tCsC667yK/BRQQm0xkKDegwFAAr0BpgI4Z7mRCw4k+TfCqX1G+SWKTCQ0jARAi70FIwLHJ9i0CWEMFAXybrOeAQH+NnJsMCMTXyLNJNIQaVCqKgGmTaKCWyL/J3D/BIi5RfaSUfJucbQfytHkq2TaJFwkdKuH6bVOTXJsM34PIR2r3r4uaZNrkbPdAPnxcNMHA9Lt7kRSAoQkGrk2SAjQwbZK+B2hg2+RNgwoAKAPfJnEHtIHhbxyPECTZ5OAq2bugCeaBVtTMWf5nfpX0PtAE09T8H5/BsMnw02pNIZhFYBxIYpPx96AK9lq3EjRJbfLy8st/GVp7mUyEAQmmJDYJgiQGfAutzD0wKBmwwrghWhDL8Jf2umdxIorCAGwx3FLQbmHsAi5XGAwksIWVTcBmcf/BFMJWKwRLEa1TTBOCGSzSJaTIx39IvbCw1TYp7MLrUUSFMYWeO3eSM8NctphJ3hSZbh7OufcNyQyyBWPwPjoM7b4hXPWvsMwZ3IKzs0oG2QI7XAR7KwwhgLsnRVDNIFtwX4pms5kS3jBhDFdPiqCKobwFt4EJT7E8GRfnUBI0qhhKW2CRy2AJQWEODsGTigbZgrsfcH3Z5EVYQn4OZUGD55A8q2CQLTj7AX2TNpbrdcCID8WeLAmSKnOQLbj7ATbLVosN47CdN7gE1Qzv7u2Hx3jNWQZsWK/DryMxFM7BXnCcfphMgslo3Gpdd7tNS7AG1wyO1Q8BZ8xz6Ha7TBBDYgSnOUHjeP3AYzBzEIIYTm9v7BbkZibJwftB5nCxJ4jh5vaSOL9yGzlCP8h5EIIYWNDr9RSJgHPofpA5CEEMRvDChIr3IjlgP8h5EIIYrMAaivfiBLvU6gcJLkxKBCuwUVS4Fwm0tzAfjcP0A0Zp4BYQsYC/cr9YSQLlwUbhIP0AG/cMqDMnS0m70goAjc3WBB7q94PEvQWa+2QyG1JjJ9hsoMHvhxhq9MP9ArIZRB1/GA1pJ+DAU8BCyS5q9wP/IXUK+MXDQRRFK9+PiPYCzhavPOg7KA/1+kEED9/vHfstWAFF56totTJPOYHZA5QONYDa/SACdliCygiZgMOTIKKERLDFS8ShugtjfqjaD24Bh5hAZAyZYMqMAXVIBCZAHIdAGMdA5X5wC3gMu9tImWA2jWhAcyIRMEErhEprHUJp1OsHEdi8TQ1z8n0aZIJpBBOfRLDFIjYKpIJ4gZr9YAVAKvj2nHrKGJgws4Lz/5zWv2sbZxgH8GKdcj4IxnFPkIODBBlDXNQQIdBRyJLBFCSC00LxIrx40G21SHV46NBq8dDB9hCBvQY8FJMWVwrFIUs0JDgQsqTkbzh9ex00aOjQPs9zP96T41a6fPFJwsv74Xmee3gBh7IJkCCpwhEryjgCC44+w8fvByVoLwAkuHMnqgMR9kTQRf+l47x0NjcdpAysKIO+wQIyZN4PyhAJ2js77TYQGuyACU+CYH2v2+Ui9PuOBKoMpCjDwq94QxBmZNwPaUMsAEIFGezg8DDYe0JvQpdyuYEVsMokUYXItB84FwWeFyt+uhusr9Px1BAKrl51uBek6DtfQRmEQIY30JiEjPuBMyk4ORkOvdNYIYUgQrd7SIZ3juTFC8c5njCUwXWwcCSGjPuBMiE49d6/97zheTOpxeF6YNM4HAY2HOePkhhKznFi4GjAI6bc5jpcwcftBxKA0jw9H56ceJ53uj3kjrAMgX2XR9O2AYcU70oPnGNqBSLCfm4fWg0WnX2bDFeUIeN+iCq/fX7qhYamNxxGtSECxbZ96OhzH44p0BELcgc51AAxHJGghsz7QUI7IVQoQyhYaCMS+D7GOnDMAfQxEkFuF4OaGDSuA5BtPyhDshdCQ7In2qDrIwte+SCEDo5OBCXodDAYDMigaQ02ZLw/KMMOEoXnqd87UgebBL6PHnRSvCaBnhZ0dtFo0On0WeOuZLg/XDSok5UmMTACeg+kGF8Q0INajU+nD2CxgRkMkHxoGMYzEM1Gc6gMFGCM6F38Gx0lIATiLGqLjRlmEqivGZZp4BKDdIEECyygV6OpDEEAXd5H9ESyu8uE6I/O1hb50bgd/jQDCxhRvNwge1pmImUIKHxz1VkBnR6MgERAhkFDonFP/GkGGCYJ1oqW+V8Gqb8QvG35TeezgNvACokPTiyg1MIATPh/AyzLJMGa6RJhRkNya0NPFPpoxP8Do0SQO9h/jMhGmXKPgkFdIIFlFacYmBDNpLq0jRFU1VkE8xEKQoUfCqYZikbRIoFxmQEfGsAGRei9xvV7Ug2fGRLgsVIQYLrBvEWCW3WDxyGd6OaQGIQQ3SJiAnpjHdVljFGCv7GRVaHm4WvLdQ2rPlkH4DkihTJEAsSCKrehUiiR4V5oCBVPn0IE8hxgBoNpFc06FcNESvD22cq1lUQhhguCoNUqbFULhcLqTTIsi+HAjycxEdDKwHQDj0PdcFN1wNv55eX5Z9duxgo2TAqQz9+fqxa2tm6sXpepEMNuDliSAKFA1tUsdTANw03XAb89P5ufTynYIILQgCCff/iwNVfZulGpVD6VqRBDhwQjCSkiQWe2XriuWy+m5wH45vdJRZsFZytfnIHSat2fy89BsrpaeQDgczFg6dXokWS0sYRQgBnnoV53XcsMAjWT/zJa/6CNHGEUwLOpvIJwvpUEWVTYWWFjc2c4FDAIBLELEYOaBNsIW2WagHCRIghlQEUQhG0DJmC4xnCFClWCQyS2QIXhXFxzVxyYlHb+iBc1WyQw4OTNNystdhZzzyqm2vn5m9XTAG/Oe72FYm+mAHg8CwsrTWze8F348CMoCZYyhWaz3KSBCA/HcbgUQf3l+xgC3+UXw1SES0WCwGCFiIXeyuPHvwCDnYvi7xeDEdgHxSMAqs3otsJWoVTa3bWGVx5EAXh1wAhevucc/MA1c6i5c4XpG/QrRrEgCp7M2c45Bfn8ZvFpcfspnK5yulorZErlcqEMkIBXdY8KCryw7lnB3Z4Ek2LgK8mSCtb8uUK6Bpdv+v3+TLHyc+9shzP4c5N98EVxYxuh7vKjFLLlUqmwUS7QTUgYeYw4kCJotVrP8H+D7EzAWqyoTScMRvufXV0B2D/niRQvzs76mPXB7u5NEe+00u+IwOp2gcHUuEOEkQnEkSp41moh7XfTKtaMolYLjAGVt0agJ6Iwgv54BNsHG8vLr19DO46jQxq2Stsl6Q0xIIpCBnMBcE+QZsj5icIPgsCnQeOPS8Djg/8GGVf9/nA8HPwG6YPy0Q3gON1u13GUmQMYUQC3t4hC/ejR8bEdOfDkCe4KKhWk9WQ1PgXfeDCRfymuxOiafYD+wcFg+HYfH6+bPihDqa7EaSswsobG7Y+3pzMDYAX/EHFXgAoSxUQMru/yEiOn4PvVXE7GyiDS2uMSE/w6Gh6MB0B+fWlJ+gCAw5Ag+7dVmytDaHRiA+oQAQn3BZXkOLhNbDC3KD8XkLDnn+wlBhLYvSEux8vjIXCYXcrnsxnbB02DUExXtZUiQgnh1MwhBBDWHxJgYgWJgVc512f2qoE1iAKepxkPnwyXKZgeHq5/muVZ2D44gpLI/iYkNBqdDg2eCaCJSBeAW1tCYqi5nMNJzlzpAt8aoOcXNow+t4WBTHZrK5OxfYCu7E6CRMdT6DSAiIHWAB4SJAjI/cGtVjkAPycvhDEgEoJnEajDLqaZbDYb9wHPIIlWIMHOQTbXls2tK+mCO4qqS0HVNQbbFAAJExKSyGgtZ3XV9gFmBENRJPAkTjsMEQREME+gwfylCxIFKDAKP3ciAnJouI7sFBLE9fz+xD6YanTbcZRExtAxacgEI0HbOTwgsArAjRWxwEUST65FwvEmiD1TLsSQIJIxMGBiBREpggcU891fLH65+GLRfPAdKJB48tBZ7s8hfhskeP78JyAkg7uCCiv4rzk7Zm3kCMMA7DbcFmZwKe4HpLZLNQcurtSl2EDInzgOjighau5EtGRVxIULx1k2SJV+gHFlVUbFofsJalStXtJMsWBBuPf7ZuZGd4JIArHk9TIq5+Hdb8YgecF/Ky6RdBlwa0YQSLJTxJdilsCWgUdDCO5QaP5G7/a6h3Vq4cZ+pyAqPGHcQZd7sws+nTENMXYZEFVEuBp0HDQYqsFaGnTmdgs0RJAQauiSkGWt01amPYQiLJ8acAYi5IYUwjtXgxcIgYYhQIKkUsHuOEDoIeucZkmSZFRl0aAYY1MADkGFi9awKeA6xMbOhxHYgySjJpHQ8HXs4AKSuoaLXpHsIQiu8d0HGg4TQACJhj2MOx0SFAG0wsEIbchZNbVl5FMnH3+IQQSO0Ft9KA40IBdBxvZl0R6SbgtoJV2SjF3HmLi4lYKy1MsB8ACmeCiGBxpe5EkCn0x76Lge+GgN20mhGGMxXK3wbxAIQRHDB/js20OeaBfSAzIpopN4QzeM5BcUMzPPUYsFvd71bU/fwmoVBEMR/MYsmP0UOMtxJl0kQJIBejUIIm/FcTBMnMr0zx8rDNgDDURwuV2VZUGAeijQ3P3C7KcA+DryTFaWn2BMBRF5niNHHeYhENIZEXZd4/UsHUARzKr8CEGA/7MoCAbJXXs3Qq8ypgI3hR7PMRFUtUDYoDZfvIbnlggyppC8pEKyKkHDELwmMAqEtTcQsZeCwZk0IYOoySWUzWpjjYmv4duBv63Ffv/4CEYMH2ngeHrCmzfnTh0RezlkX5lMZBl8hIaNJuzMWs+ZsWLcl+X948tH9IqShAmvK0ynUxLOmYigYV+FzqbuX7k4HKqwr6mr2mMGVgxFUd7zj4NYFJMJmN+ZqQgiYrE4CBH338T5Jsza1pUfUPPkipiIAg8PEwpEroa/CIiIczmiJ3tna3sXcGtNVTuNfSJjCuGJQgEQtyN8NrTVEBGHZ7uIJQBLheFSpzOE7gClf214/77dvrs7joFFCMF/K10RwWC5RKjOCbYNzM3NsQzuPFrd1N9btWUPMZuGZ5EgiGMZjAkGItLKcDJSVNsGJfT7rEIIoYgj96AIXFxMl5EQg394Mvs0MO1guFksro5sCIMYCTHg7zsX/YhQwrOrqyMYZBCttTUCSqewSQODejlIKdmFVURfIgZP+P4oBBbB7CbEIlQxGnkCDcdASPbRggaPGGkcocnQEBAjl6vmDURczudzEnwaJ+i5vWTm82hAVTVLYEAFo4JXr4CKadYQFVHQeBEa+FTNExSxnZPGs0PQPOPkf5xPJd+5ehrOlhAAAAAASUVORK5CYII=",
        "clove-export:InventoryView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAbAgMAAADwuhzGAAAACVBMVEX////FxcV/f39oonk8AAAAAXRSTlMAQObYZgAAAEtJREFUeF6FzrEJQCEMBFBJ5yA2f58TsXIUl7D/pTilMWghaEzzCDm4mPu0Vo97QVi+cppfQfxZByCxls0sAX7LOyTRIovkZ1FVnu9uVhmTPV1xigAAAABJRU5ErkJggg==",
        "clove-export:InventoryView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAMAgMAAADJx68NAAAACVBMVEX///9mZmb///+ofUk6AAAAAXRSTlMAQObYZgAAAD5JREFUeF4NyLENgCAQhtFPowkMcCPAHDT0FPzJlTbuQesA7OtVL3lcNOwYqE+2nKJG1uIOTfFv/OfU8yGxftHPCVvoLbDmAAAAAElFTkSuQmCC",
        "clove-export:InventoryView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAQBAMAAACW+SCeAAAAJFBMVEX///8AAADSFBT/MzPQnk7SFBT/9+H/56yWczEAAAB/YCb/1YUgvV6jAAAAA3RSTlMAAAD6dsTeAAAA7ElEQVR4Xk3PvWrDMBSG4W/V6GwdM3YWGbRrqOvRk29AJWQPMV4LgXpRK/9w9g4lXU2cVjfXTxWFGow4Dy8cCYAIUBR3Iq9FkSdAOSfY3I9aN29biHOeODnqhkbd0tw+hTHGJ6l3kv4jB6bToYrf11Y3ULWeD59xue4xxeXy/jHuPMZd3bw8XqqYMFr7FQzDJpjB2kic42JvK5FxMF1vq9hCLfZh7YNhiGBu3bOtPFRFOwXDkHimLh4YaGtaAsYdtQSYnta+1Wm9nm/dOYU5LfPlhxz+pkPp8zPVUOYQEMV91IaHF/z7lIj/G34ADQNy/t9PfnoAAAAASUVORK5CYII=",
        "clove-export:InventoryView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAQBAMAAAD34QLcAAAAJ1BMVEX///8AAADSFBTv7+/SFBQCZwBmy2ZnzWdmzWYAAADw8PCZ/5r/MzM3iRvUAAAAA3RSTlMAAAD6dsTeAAAAtUlEQVR4XkXPsQrCMBAG4FszZnR0dA4Vqk8QyFaqRUep9QmsL2Bca9PloFtx0FV8gy6FPJR/WtAMgS//cbkjIsaRcsZ8l5JIKNWpetF4r+s5kbuV5fkJwYHXdG9j0zObvppYxF6TMD7woNa2QdD0RoNRZC/tgFDjJpftNhZEASgexzzK2wEhgW5rbZK0A8KR3emtlmObUMCu+KRZ7EPr8NHE/xjF7TckjSu8VpWANcJpQbwyQ1/5DF6VkRumuAAAAABJRU5ErkJggg==",
        "clove-export:InventoryView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAMAgMAAADJx68NAAAACVBMVEX///9mZmb///+ofUk6AAAAAXRSTlMAQObYZgAAAD5JREFUeF4NyLENgCAQhtFPowkMcCPAHDT0FPzJlTbuQesA7OtVL3lcNOwYqE+2nKJG1uIOTfFv/OfU8yGxftHPCVvoLbDmAAAAAElFTkSuQmCC",
        "clove-export:InventoryView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAQBAMAAACW+SCeAAAAJFBMVEX///8AAADSFBT/MzPQnk7SFBT/9+H/56yWczEAAAB/YCb/1YUgvV6jAAAAA3RSTlMAAAD6dsTeAAAA7ElEQVR4Xk3PvWrDMBSG4W/V6GwdM3YWGbRrqOvRk29AJWQPMV4LgXpRK/9w9g4lXU2cVjfXTxWFGow4Dy8cCYAIUBR3Iq9FkSdAOSfY3I9aN29biHOeODnqhkbd0tw+hTHGJ6l3kv4jB6bToYrf11Y3ULWeD59xue4xxeXy/jHuPMZd3bw8XqqYMFr7FQzDJpjB2kic42JvK5FxMF1vq9hCLfZh7YNhiGBu3bOtPFRFOwXDkHimLh4YaGtaAsYdtQSYnta+1Wm9nm/dOYU5LfPlhxz+pkPp8zPVUOYQEMV91IaHF/z7lIj/G34ADQNy/t9PfnoAAAAASUVORK5CYII=",
        "clove-export:InventoryView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAMAgMAAADJx68NAAAACVBMVEX///9mZmb///+ofUk6AAAAAXRSTlMAQObYZgAAAD5JREFUeF4NyLENgCAQhtFPowkMcCPAHDT0FPzJlTbuQesA7OtVL3lcNOwYqE+2nKJG1uIOTfFv/OfU8yGxftHPCVvoLbDmAAAAAElFTkSuQmCC",
        "clove-export:InventoryView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAMAgMAAADJx68NAAAACVBMVEX///9mZmb///+ofUk6AAAAAXRSTlMAQObYZgAAAD5JREFUeF4NyLENgCAQhtFPowkMcCPAHDT0FPzJlTbuQesA7OtVL3lcNOwYqE+2nKJG1uIOTfFv/OfU8yGxftHPCVvoLbDmAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("InventoryView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const InventoryView: FC<InventoryViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-inventory-view ${ className }` }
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
