/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type CatalogUbuntuWithTabsViewSlot = "builder.header.status.limit" | "builder.header.status.membership" | "builder.header.title" | "builder.mode.header" | "builders_club_list_template" | "builders_club_subitem_template" | "builders_club_topitem_template" | "catalog_main_container" | "catalog.header.background.body" | "catalog.header.background.border" | "catalog.header.description" | "catalog.header.icon" | "catalog.header.image" | "catalog.header.title" | "catalog.mode.header" | "clear_search_button" | "DOWNBTN" | "drop_button" | "icon" | "ICON_IMAGE" | "item_hilight_inner" | "item_hilight_outer" | "item_title" | "ITEM_TITLE,SELECTION_COLOR" | "layoutContainer" | "navigationContainer" | "navigationList" | "normal_list_template" | "normal_subitem_template" | "normal_topitem_template" | "search_waiting_for_results_mask" | "search.clear.icon" | "search.helper" | "search.input" | "searchContainer" | "SELECTION_HILIGHT" | "tab_button" | "tab_context" | "UBUNTU";

export interface CatalogUbuntuWithTabsViewProps
{
    className?: string;
    slots?: Partial<Record<CatalogUbuntuWithTabsViewSlot, ReactNode>>;
    visibility?: Partial<Record<CatalogUbuntuWithTabsViewSlot, boolean>>;
    captions?: Partial<Record<CatalogUbuntuWithTabsViewSlot, string>>;
    itemListOrder?: Partial<Record<CatalogUbuntuWithTabsViewSlot, CatalogUbuntuWithTabsViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "catalog_ubuntu_with_tabs",
    "width": 570,
    "height": 635,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "570",
                "height": "635",
                "params": "98337",
                "style": "3",
                "name": "catalog_main_container",
                "caption": "%24%7Bcatalog.title%7D",
                "color": "0xff418db0",
                "width_min": "570",
                "width_max": "570",
                "height_min": "570"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "33",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "3",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "background",
                    "attributes": {
                        "x": "1",
                        "y": "35",
                        "width": "568",
                        "height": "90",
                        "params": "144",
                        "style": "3",
                        "name": "catalog.header.background.border",
                        "color": "0xffff376275",
                        "background": "true"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "background",
                            "attributes": {
                                "x": "2",
                                "y": "2",
                                "width": "564",
                                "height": "86",
                                "params": "144",
                                "style": "3",
                                "name": "catalog.header.background.body",
                                "color": "0xffff0e3f52",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "568",
                                "height": "90",
                                "params": "144",
                                "style": "3",
                                "name": "catalog.header.image",
                                "blend": "0.1"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}catalogue/catalog_header_roombuilder.gif",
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
                                    "value": "2",
                                    "type": "Number"
                                },
                                {
                                    "key": "zoom_y",
                                    "value": "2",
                                    "type": "Number"
                                },
                                {
                                    "key": "greyscale",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "24",
                                "y": "30",
                                "width": "40",
                                "height": "35",
                                "params": "16",
                                "style": "3",
                                "name": "catalog.header.icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}catalogue/icon_1.png",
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
                                    "value": "2",
                                    "type": "Number"
                                },
                                {
                                    "key": "zoom_y",
                                    "value": "2",
                                    "type": "Number"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.0.3",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "570",
                                "height": "90",
                                "params": "16",
                                "style": "3",
                                "name": "catalog.mode.header",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.3.0",
                                    "type": "formatted_text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "11",
                                        "width": "133",
                                        "height": "24",
                                        "params": "16",
                                        "style": "3",
                                        "name": "catalog.header.title",
                                        "caption": "%24%7Bcatalog.header%7D"
                                    },
                                    "variables": [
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
                                    "id": "0.0.3.1",
                                    "type": "formatted_text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "34",
                                        "width": "475",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "catalog.header.description",
                                        "caption": "%24%7Bcatalog.description%7D"
                                    },
                                    "variables": [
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
                            "id": "0.0.4",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "570",
                                "height": "90",
                                "params": "16",
                                "style": "3",
                                "name": "builder.mode.header"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.4.0",
                                    "type": "formatted_text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "11",
                                        "width": "226",
                                        "height": "30",
                                        "params": "16",
                                        "style": "3",
                                        "name": "builder.header.title",
                                        "caption": "%24%7Bbuilder.header.title%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_size",
                                            "value": "24",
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
                                    "id": "0.0.4.1",
                                    "type": "formatted_text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "41",
                                        "width": "475",
                                        "height": "19",
                                        "params": "16",
                                        "style": "3",
                                        "name": "builder.header.status.membership",
                                        "caption": "%24%7Bbuilder.header.status.membership%7D"
                                    },
                                    "variables": [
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
                                            "value": "2",
                                            "type": "Number"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.0.4.2",
                                    "type": "formatted_text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "56",
                                        "width": "475",
                                        "height": "19",
                                        "params": "16",
                                        "style": "3",
                                        "name": "builder.header.status.limit",
                                        "caption": "%24%7Bbuilder.header.status.limit%7D"
                                    },
                                    "variables": [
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
                                            "value": "2",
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
                    "id": "0.1",
                    "type": "border",
                    "attributes": {
                        "x": "8",
                        "y": "131",
                        "width": "184",
                        "height": "24",
                        "params": "16",
                        "style": "105",
                        "name": "searchContainer"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "formatted_text",
                            "attributes": {
                                "x": "4",
                                "y": "3",
                                "width": "82",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "name": "search.helper",
                                "caption": "%24%7Bcatalog.search%7D",
                                "blend": "0.5"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "left",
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
                        },
                        {
                            "id": "0.1.1",
                            "type": "input",
                            "attributes": {
                                "x": "4",
                                "y": "3",
                                "width": "144",
                                "height": "18",
                                "params": "1",
                                "style": "3",
                                "name": "search.input"
                            },
                            "variables": [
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
                        },
                        {
                            "id": "0.1.2",
                            "type": "region",
                            "attributes": {
                                "x": "160",
                                "y": "2",
                                "width": "20",
                                "height": "20",
                                "params": "17",
                                "style": "3",
                                "name": "clear_search_button",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.2.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "20",
                                        "height": "20",
                                        "params": "16",
                                        "style": "3",
                                        "name": "search.clear.icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:CatalogUbuntuWithTabsView:0",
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
                        "x": "8",
                        "y": "159",
                        "width": "184",
                        "height": "433",
                        "params": "2064",
                        "style": "6",
                        "name": "navigationContainer",
                        "caption": "Catalog"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "border",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "184",
                                "height": "433",
                                "params": "2064",
                                "style": "6",
                                "blend": "0.5"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.1",
                            "type": "scrollable_itemlist_vertical",
                            "attributes": {
                                "x": "3",
                                "y": "5",
                                "width": "178",
                                "height": "423",
                                "params": "2064",
                                "style": "3",
                                "name": "navigationList",
                                "caption": "Catalog"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.1.0",
                                    "type": "itemlist",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "178",
                                        "height": "19",
                                        "params": "16",
                                        "style": "3",
                                        "name": "normal_list_template"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.2.1.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "19",
                                        "width": "180",
                                        "height": "21",
                                        "params": "131089",
                                        "style": "0",
                                        "name": "normal_topitem_template",
                                        "color": "0xff777777",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.1.1.0",
                                            "type": "background",
                                            "attributes": {
                                                "x": "1",
                                                "y": "0",
                                                "width": "178",
                                                "height": "21",
                                                "params": "16",
                                                "style": "106",
                                                "color": "0xffffb4b4ae",
                                                "background": "true",
                                                "tags": "SELECTION_HILIGHT"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.1.1.0.0",
                                                    "type": "background",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "178",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "item_hilight_outer",
                                                        "color": "0xffff82d1ed",
                                                        "background": "true"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.1.1.0.0.0",
                                                            "type": "background",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "2",
                                                                "width": "178",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "item_hilight_inner",
                                                                "color": "0xffff63c5e9",
                                                                "background": "true"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.1.1.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "1",
                                                "width": "20",
                                                "height": "20",
                                                "params": "16",
                                                "style": "0",
                                                "name": "icon",
                                                "tags": "ICON_IMAGE"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_1.png",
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
                                            "id": "0.2.1.1.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "26",
                                                "y": "2",
                                                "width": "27",
                                                "height": "17",
                                                "params": "176",
                                                "style": "3",
                                                "name": "item_title",
                                                "caption": "item",
                                                "tags": "ITEM_TITLE%2CSELECTION_COLOR"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "etching_color",
                                                    "value": "0xffb4b4ae",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "etching_position",
                                                    "value": "top",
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
                                            "id": "0.2.1.1.3",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "145",
                                                "y": "6",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "5",
                                                "name": "drop_button",
                                                "color": "0x0999999",
                                                "visible": "false",
                                                "tags": "DOWNBTN"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.2.1.2",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "40",
                                        "width": "179",
                                        "height": "21",
                                        "params": "131089",
                                        "style": "0",
                                        "name": "normal_subitem_template",
                                        "color": "0xff777777",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.1.2.0",
                                            "type": "background",
                                            "attributes": {
                                                "x": "1",
                                                "y": "0",
                                                "width": "178",
                                                "height": "20",
                                                "params": "16",
                                                "style": "106",
                                                "color": "0xffffb4b4ae",
                                                "background": "true",
                                                "tags": "SELECTION_HILIGHT"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.1.2.0.0",
                                                    "type": "background",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "178",
                                                        "height": "19",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "item_hilight_outer",
                                                        "color": "0xffff82d1ed",
                                                        "background": "true"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.1.2.0.0.0",
                                                            "type": "background",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "2",
                                                                "width": "178",
                                                                "height": "15",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "item_hilight_inner",
                                                                "color": "0xffff63c5e9",
                                                                "background": "true"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.1.2.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "15",
                                                "y": "0",
                                                "width": "20",
                                                "height": "20",
                                                "params": "16",
                                                "style": "0",
                                                "name": "icon",
                                                "tags": "ICON_IMAGE"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_2.png",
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
                                            "id": "0.2.1.2.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "42",
                                                "y": "1",
                                                "width": "55",
                                                "height": "17",
                                                "params": "176",
                                                "style": "3",
                                                "name": "item_title",
                                                "caption": "sub-item",
                                                "tags": "ITEM_TITLE%2CSELECTION_COLOR"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "etching_color",
                                                    "value": "0xffb4b4ae",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "etching_position",
                                                    "value": "top",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x52819a",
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
                                                    "key": "italic",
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
                                            "id": "0.2.1.2.3",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "145",
                                                "y": "6",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "5",
                                                "name": "drop_button",
                                                "color": "0x0999999",
                                                "visible": "false",
                                                "tags": "DOWNBTN"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.2.1.3",
                                    "type": "itemlist",
                                    "attributes": {
                                        "x": "0",
                                        "y": "61",
                                        "width": "178",
                                        "height": "19",
                                        "params": "16",
                                        "style": "3",
                                        "name": "builders_club_list_template"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.2.1.4",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "80",
                                        "width": "180",
                                        "height": "21",
                                        "params": "131089",
                                        "style": "0",
                                        "name": "builders_club_topitem_template",
                                        "color": "0xff777777",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.1.4.0",
                                            "type": "background",
                                            "attributes": {
                                                "x": "1",
                                                "y": "0",
                                                "width": "178",
                                                "height": "21",
                                                "params": "16",
                                                "style": "106",
                                                "color": "0xffffb4b4ae",
                                                "background": "true",
                                                "tags": "SELECTION_HILIGHT"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.1.4.0.0",
                                                    "type": "background",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "178",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "item_hilight_outer",
                                                        "color": "0xffffffb53c",
                                                        "background": "true"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.1.4.0.0.0",
                                                            "type": "background",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "2",
                                                                "width": "178",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "item_hilight_inner",
                                                                "color": "0xffffff8d00",
                                                                "background": "true"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.1.4.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "1",
                                                "width": "20",
                                                "height": "20",
                                                "params": "16",
                                                "style": "0",
                                                "name": "icon",
                                                "tags": "ICON_IMAGE"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_1.png",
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
                                            "id": "0.2.1.4.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "26",
                                                "y": "2",
                                                "width": "27",
                                                "height": "17",
                                                "params": "176",
                                                "style": "3",
                                                "name": "item_title",
                                                "caption": "item",
                                                "tags": "ITEM_TITLE%2CSELECTION_COLOR"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "etching_color",
                                                    "value": "0xffcf7200",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "etching_position",
                                                    "value": "top",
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
                                            "id": "0.2.1.4.3",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "145",
                                                "y": "6",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "5",
                                                "name": "drop_button",
                                                "color": "0x0999999",
                                                "visible": "false",
                                                "tags": "DOWNBTN"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.2.1.5",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "101",
                                        "width": "179",
                                        "height": "21",
                                        "params": "131089",
                                        "style": "0",
                                        "name": "builders_club_subitem_template",
                                        "color": "0xff777777",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.1.5.0",
                                            "type": "background",
                                            "attributes": {
                                                "x": "1",
                                                "y": "0",
                                                "width": "178",
                                                "height": "20",
                                                "params": "16",
                                                "style": "106",
                                                "color": "0xffffb4b4ae",
                                                "background": "true",
                                                "tags": "SELECTION_HILIGHT"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.2.1.5.0.0",
                                                    "type": "background",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "178",
                                                        "height": "19",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "item_hilight_outer",
                                                        "color": "0xffffffb53c",
                                                        "background": "true"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.2.1.5.0.0.0",
                                                            "type": "background",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "2",
                                                                "width": "178",
                                                                "height": "15",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "item_hilight_inner",
                                                                "color": "0xffffff8d00",
                                                                "background": "true"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.2.1.5.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "15",
                                                "y": "0",
                                                "width": "20",
                                                "height": "20",
                                                "params": "16",
                                                "style": "0",
                                                "name": "icon",
                                                "tags": "ICON_IMAGE"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_2.png",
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
                                            "id": "0.2.1.5.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "42",
                                                "y": "1",
                                                "width": "55",
                                                "height": "17",
                                                "params": "176",
                                                "style": "3",
                                                "name": "item_title",
                                                "caption": "sub-item",
                                                "tags": "ITEM_TITLE%2CSELECTION_COLOR"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "etching_color",
                                                    "value": "0xffcf7200",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "etching_position",
                                                    "value": "top",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xb77734",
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
                                                    "key": "italic",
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
                                            "id": "0.2.1.5.3",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "145",
                                                "y": "6",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "5",
                                                "name": "drop_button",
                                                "color": "0x0999999",
                                                "visible": "false",
                                                "tags": "DOWNBTN"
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
                    "id": "0.3",
                    "type": "container",
                    "attributes": {
                        "x": "200",
                        "y": "131",
                        "width": "360",
                        "height": "460",
                        "params": "2064",
                        "style": "0",
                        "name": "layoutContainer",
                        "background": "true",
                        "tags": "UBUNTU"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.4",
                    "type": "tab_context",
                    "attributes": {
                        "x": "0",
                        "y": "5",
                        "width": "568",
                        "height": "30",
                        "params": "0",
                        "style": "3",
                        "name": "tab_context"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "tab_button",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "110",
                                "height": "30",
                                "params": "17",
                                "style": "3",
                                "name": "tab_button"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.5",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "570",
                        "height": "598",
                        "params": "2176",
                        "style": "3",
                        "name": "search_waiting_for_results_mask",
                        "color": "0x6f6feceae0",
                        "visible": "false",
                        "background": "true"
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
        "clove-export:CatalogUbuntuWithTabsView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAASCAMAAACKJ8VmAAAAVFBMVEX///8AAAAAAAAAAAC7jQD/60bRpQC8jgC8jQDYaGP/jYbSpgDQowD/6kaObAL/6kX+6kXZaWTqznwmw+3RowAlwuzZaWONawImwu3pznvqznvpzXtXEhbhAAAAA3RSTlMAMwAOHaHuAAAAhElEQVR4XlXMVxIDMQhEQUkDihuD8/3vaWFsXPs+u2DcPwDuFGqtJ8IFtRS4YMDYUa4FP8HMDXesJlg4Dg07VngFnuMQJ+rkP4JxaR0ypQ4i4DEecUqJBIIAC1DOAi70F9m45aQgAhnNiRREXpANHVV5PEF2oV/bBgUTSUHFeS18MwnWGyl+BMdL0eMzAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("CatalogUbuntuWithTabsView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const CatalogUbuntuWithTabsView: FC<CatalogUbuntuWithTabsViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-catalog-ubuntu-with-tabs-view ${ className }` }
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

