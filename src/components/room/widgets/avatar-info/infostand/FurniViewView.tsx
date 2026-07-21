/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type FurniViewViewSlot = "bc_place_button" | "bcw_icon" | "button_list" | "buyout_button" | "catalog" | "catalog_button" | "chest_item_count" | "close" | "custom_variables" | "expiration_text" | "extend_button" | "furni_details_spacer" | "furni_details_text" | "group_badge_image" | "group_details_container" | "group_details_spacer" | "group_name" | "icon" | "image" | "image_container" | "images_spacer" | "info_border" | "infostand_element_list" | "locked_icon" | "move" | "name" | "name_extra_text" | "name_text" | "nft_icon" | "nft_indicator" | "owner_link" | "owner_name" | "owner_region" | "owner_spacer" | "pickup" | "purchase_buttons" | "rarity_item_overlay_container" | "rarity_item_overlay_widget" | "rent_button" | "rotate" | "save_branding_configuration" | "set_values" | "temp_icon" | "unique_item_background_bottom" | "unique_item_background_container" | "unique_item_background_mid" | "unique_item_background_top" | "unique_item_overlay_container" | "unique_item_plaque_widget" | "use" | "value" | "variable_list" | "wired_chest_elements" | "wired_icon" | "wired_inspect";

export interface FurniViewViewProps
{
    className?: string;
    slots?: Partial<Record<FurniViewViewSlot, ReactNode>>;
    visibility?: Partial<Record<FurniViewViewSlot, boolean>>;
    captions?: Partial<Record<FurniViewViewSlot, string>>;
    itemListOrder?: Partial<Record<FurniViewViewSlot, FurniViewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "furni_view",
    "width": 429,
    "height": 97,
    "nodes": [
        {
            "id": "0",
            "type": "itemlist",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "429",
                "height": "97",
                "params": "16",
                "style": "0"
            },
            "variables": [
                {
                    "key": "spacing",
                    "value": "10",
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
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "190",
                        "height": "372",
                        "params": "16",
                        "style": "2",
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
                            "type": "itemlist",
                            "attributes": {
                                "x": "10",
                                "y": "10",
                                "width": "170",
                                "height": "355",
                                "params": "8388624",
                                "style": "0",
                                "name": "infostand_element_list"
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
                                    "id": "0.0.1.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "159",
                                        "height": "12",
                                        "params": "144",
                                        "style": "0",
                                        "name": "name_text",
                                        "caption": "Furni%20name"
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
                                    "id": "0.0.1.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "17",
                                        "width": "159",
                                        "height": "12",
                                        "params": "144",
                                        "style": "0",
                                        "name": "name_extra_text",
                                        "caption": "Chest%20name",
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
                                    "id": "0.0.1.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "17",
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
                                    "id": "0.0.1.3",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "137",
                                        "y": "23",
                                        "width": "31",
                                        "height": "15",
                                        "params": "262224",
                                        "style": "3",
                                        "name": "wired_chest_elements"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "3",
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
                                            "id": "0.0.1.3.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "-3",
                                                "width": "13",
                                                "height": "18",
                                                "params": "16",
                                                "style": "3",
                                                "name": "locked_icon"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:FurniViewView:0",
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
                                        },
                                        {
                                            "id": "0.0.1.3.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "16",
                                                "y": "0",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "3",
                                                "name": "wired_icon"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_80.png",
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
                                    "id": "0.0.1.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "43",
                                        "width": "170",
                                        "height": "130",
                                        "params": "16",
                                        "style": "0",
                                        "name": "image_container",
                                        "height_min": "45"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.4.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "130",
                                                "params": "2096",
                                                "style": "0",
                                                "name": "unique_item_background_container",
                                                "visible": "false",
                                                "height_min": "45"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.4.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "8",
                                                        "y": "-1",
                                                        "width": "5",
                                                        "height": "9",
                                                        "params": "0",
                                                        "style": "0",
                                                        "name": "unique_item_background_bottom"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:1",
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
                                                    "id": "0.0.1.4.0.1",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "155",
                                                        "y": "-1",
                                                        "width": "5",
                                                        "height": "9",
                                                        "params": "0",
                                                        "style": "0",
                                                        "name": "unique_item_background_bottom"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:2",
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
                                                    "id": "0.0.1.4.0.2",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "5",
                                                        "width": "170",
                                                        "height": "120",
                                                        "params": "2064",
                                                        "style": "0",
                                                        "name": "unique_item_background_mid"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:3",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.1.4.0.3",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "170",
                                                        "height": "5",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "unique_item_background_top"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:4",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.1.4.0.4",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "125",
                                                        "width": "170",
                                                        "height": "5",
                                                        "params": "1040",
                                                        "style": "0",
                                                        "name": "unique_item_background_bottom"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:5",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.1.4.0.5",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "8",
                                                        "y": "123",
                                                        "width": "5",
                                                        "height": "9",
                                                        "params": "1024",
                                                        "style": "0",
                                                        "name": "unique_item_background_bottom"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:6",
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
                                                    "id": "0.0.1.4.0.6",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "155",
                                                        "y": "123",
                                                        "width": "5",
                                                        "height": "9",
                                                        "params": "1024",
                                                        "style": "0",
                                                        "name": "unique_item_background_bottom"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:7",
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
                                            "id": "0.0.1.4.1",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "5",
                                                "y": "5",
                                                "width": "140",
                                                "height": "120",
                                                "params": "8388624",
                                                "style": "0",
                                                "name": "image",
                                                "height_min": "45"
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
                                            "id": "0.0.1.4.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "130",
                                                "params": "2096",
                                                "style": "0",
                                                "name": "unique_item_overlay_container",
                                                "visible": "false",
                                                "height_min": "45"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.4.2.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "5",
                                                        "width": "170",
                                                        "height": "120",
                                                        "params": "2064",
                                                        "style": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:FurniViewView:8",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.1.4.2.1",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "6",
                                                        "width": "40",
                                                        "height": "40",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "unique_item_plaque_widget"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "limited_item_overlay_preview",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.1.4.3",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "130",
                                                "params": "2096",
                                                "style": "0",
                                                "name": "rarity_item_overlay_container",
                                                "visible": "false"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.4.3.0",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "128",
                                                        "y": "6",
                                                        "width": "40",
                                                        "height": "40",
                                                        "params": "16",
                                                        "style": "0",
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
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.5",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "178",
                                        "width": "170",
                                        "height": "18",
                                        "params": "16",
                                        "style": "0",
                                        "name": "nft_indicator"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.5.0",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "18",
                                                "height": "18",
                                                "params": "16",
                                                "style": "3",
                                                "name": "nft_icon"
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
                                    "id": "0.0.1.6",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "201",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "owner_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.7",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "207",
                                        "width": "170",
                                        "height": "17",
                                        "params": "17",
                                        "style": "0",
                                        "name": "owner_region",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.7.0",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "0",
                                                "y": "2",
                                                "width": "20",
                                                "height": "15",
                                                "params": "16",
                                                "style": "21",
                                                "name": "owner_link"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.7.1",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "15",
                                                "height": "15",
                                                "params": "16",
                                                "style": "3",
                                                "name": "bcw_icon",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}/catalogue/icon_193.png",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "fit_size_to_contents",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.7.2",
                                            "type": "text",
                                            "attributes": {
                                                "x": "20",
                                                "y": "0",
                                                "width": "150",
                                                "height": "15",
                                                "params": "16",
                                                "style": "0",
                                                "name": "owner_name"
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
                                            "id": "0.0.1.7.3",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "15",
                                                "height": "15",
                                                "params": "3932176",
                                                "style": "3",
                                                "name": "temp_icon",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "${image.library.url}catalogue/icon_80.png",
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
                                },
                                {
                                    "id": "0.0.1.8",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "229",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "group_details_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.9",
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "235",
                                        "width": "170",
                                        "height": "40",
                                        "params": "17",
                                        "style": "0",
                                        "name": "group_details_container",
                                        "treshold": "0"
                                    },
                                    "variables": [
                                        {
                                            "key": "tool_tip_caption",
                                            "value": "${infostand.group.link.tooltip}",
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
                                            "id": "0.0.1.9.0",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "40",
                                                "height": "40",
                                                "params": "16",
                                                "style": "0",
                                                "name": "group_badge_image"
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
                                            "id": "0.0.1.9.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "45",
                                                "y": "10",
                                                "width": "128",
                                                "height": "37",
                                                "params": "16",
                                                "style": "0",
                                                "name": "group_name"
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.10",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "280",
                                        "width": "170",
                                        "height": "23",
                                        "params": "16",
                                        "style": "0",
                                        "name": "expiration_text",
                                        "caption": "%24%7Binfostand.rent.expiration%7D"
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
                                    "id": "0.0.1.11",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "0",
                                        "y": "308",
                                        "width": "170",
                                        "height": "23",
                                        "params": "16",
                                        "style": "100",
                                        "name": "purchase_buttons"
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
                                            "id": "0.0.1.11.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "90",
                                                "height": "23",
                                                "params": "17",
                                                "style": "0",
                                                "name": "bc_place_button"
                                            },
                                            "variables": [
                                                {
                                                    "key": "tool_tip_caption",
                                                    "value": "${infostand.button.place_more.tooltip}",
                                                    "type": "String"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.1.11.0.0",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "0",
                                                        "width": "79",
                                                        "height": "22",
                                                        "params": "4194320",
                                                        "style": "3"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "resize_on_item_update",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.11.0.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "2",
                                                                "width": "20",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:FurniViewView:9",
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
                                                            "id": "0.0.1.11.0.0.1",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "20",
                                                                "y": "4",
                                                                "width": "59",
                                                                "height": "13",
                                                                "params": "16",
                                                                "style": "3",
                                                                "caption": "%24%7Binfostand.button.place_more%7D"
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
                                                                    "key": "text_style",
                                                                    "value": "regular",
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
                                        },
                                        {
                                            "id": "0.0.1.11.1",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "95",
                                                "y": "0",
                                                "width": "72",
                                                "height": "23",
                                                "params": "17",
                                                "style": "0",
                                                "name": "catalog_button",
                                                "tags": "catalog"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.11.1.0",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "2",
                                                        "y": "0",
                                                        "width": "64",
                                                        "height": "22",
                                                        "params": "4194320",
                                                        "style": "3"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "resize_on_item_update",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.11.1.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "3",
                                                                "width": "20",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "3",
                                                                "name": "icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:FurniViewView:10",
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
                                                            "id": "0.0.1.11.1.0.1",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "20",
                                                                "y": "4",
                                                                "width": "44",
                                                                "height": "13",
                                                                "params": "16",
                                                                "style": "3",
                                                                "caption": "%24%7Binfostand.button.buy%7D"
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
                                                                    "key": "text_style",
                                                                    "value": "regular",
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
                                        },
                                        {
                                            "id": "0.0.1.11.2",
                                            "type": "button",
                                            "attributes": {
                                                "x": "172",
                                                "y": "0",
                                                "width": "130",
                                                "height": "23",
                                                "params": "131089",
                                                "style": "0",
                                                "name": "rent_button",
                                                "caption": "%24%7Binfostand.button.rent%7D"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.11.3",
                                            "type": "button",
                                            "attributes": {
                                                "x": "307",
                                                "y": "0",
                                                "width": "143",
                                                "height": "23",
                                                "params": "131089",
                                                "style": "0",
                                                "name": "extend_button",
                                                "caption": "%24%7Binfostand.button.extend%7D"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.11.4",
                                            "type": "button",
                                            "attributes": {
                                                "x": "455",
                                                "y": "0",
                                                "width": "143",
                                                "height": "23",
                                                "params": "131089",
                                                "style": "0",
                                                "name": "buyout_button",
                                                "caption": "%24%7Binfostand.button.buyout%7D"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.12",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "336",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "furni_details_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.13",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "342",
                                        "width": "170",
                                        "height": "13",
                                        "params": "16",
                                        "style": "0",
                                        "name": "chest_item_count",
                                        "caption": "Items%3A",
                                        "visible": "false"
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
                                    "id": "0.0.1.14",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "342",
                                        "width": "170",
                                        "height": "13",
                                        "params": "16",
                                        "style": "0",
                                        "name": "furni_details_text",
                                        "caption": "Furni%20details"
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
                },
                {
                    "id": "0.1",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "190",
                        "height": "62",
                        "params": "17",
                        "style": "2",
                        "name": "custom_variables",
                        "color": "0x0999999"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "border",
                            "attributes": {
                                "x": "3",
                                "y": "3",
                                "width": "184",
                                "height": "56",
                                "params": "8388624",
                                "style": "3",
                                "color": "0x0333333"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "55",
                                        "y": "4",
                                        "width": "75",
                                        "height": "24",
                                        "params": "131281",
                                        "style": "3",
                                        "name": "set_values",
                                        "caption": "Set%20values"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.1.0.1",
                                    "type": "itemlist",
                                    "attributes": {
                                        "x": "0",
                                        "y": "32",
                                        "width": "214",
                                        "height": "26",
                                        "params": "8536080",
                                        "style": "3",
                                        "name": "variable_list"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.1.0.1.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "183",
                                                "height": "26",
                                                "params": "16",
                                                "style": "3"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.1.0.1.0.0",
                                                    "type": "label",
                                                    "attributes": {
                                                        "x": "1",
                                                        "y": "2",
                                                        "width": "41",
                                                        "height": "17",
                                                        "params": "16",
                                                        "style": "3",
                                                        "name": "name",
                                                        "caption": "Name%3A"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.1.0.1.0.1",
                                                    "type": "input",
                                                    "attributes": {
                                                        "x": "80",
                                                        "y": "2",
                                                        "width": "100",
                                                        "height": "17",
                                                        "params": "1",
                                                        "style": "3",
                                                        "name": "value"
                                                    },
                                                    "variables": [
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
                                                    "id": "0.1.0.1.0.2",
                                                    "type": "border",
                                                    "attributes": {
                                                        "x": "80",
                                                        "y": "0",
                                                        "width": "100",
                                                        "height": "20",
                                                        "params": "16",
                                                        "style": "3",
                                                        "color": "0x0cccccc"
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
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "0",
                        "y": "72",
                        "width": "1280",
                        "height": "25",
                        "params": "16",
                        "style": "0",
                        "name": "button_list"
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
                            "id": "0.2.0",
                            "type": "button",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "134",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "move",
                                "caption": "%24%7Binfostand.button.move%7D"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.1",
                            "type": "button",
                            "attributes": {
                                "x": "144",
                                "y": "0",
                                "width": "141",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "rotate",
                                "caption": "%24%7Binfostand.button.rotate%7D"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.2",
                            "type": "button",
                            "attributes": {
                                "x": "295",
                                "y": "0",
                                "width": "139",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "pickup",
                                "caption": "%24%7Binfostand.button.pickup%7D"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.3",
                            "type": "button",
                            "attributes": {
                                "x": "444",
                                "y": "0",
                                "width": "175",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "save_branding_configuration",
                                "caption": "%24%7Binfostand.button.savebranding%7D"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.4",
                            "type": "button",
                            "attributes": {
                                "x": "629",
                                "y": "0",
                                "width": "126",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "use",
                                "caption": "%24%7Binfostand.button.use%7D"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.5",
                            "type": "button",
                            "attributes": {
                                "x": "765",
                                "y": "0",
                                "width": "59",
                                "height": "25",
                                "params": "131089",
                                "style": "1",
                                "name": "wired_inspect",
                                "caption": "%24%7Binfostand.button.wired_inspect%7D"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:FurniViewView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAASBAMAAAByRUkBAAAAKlBMVEUAAAAAAADMzMyzs7P////O//9mmNCZy//l5eWZmZlnmNCAgICay//N///ho/BhAAAAAXRSTlMAQObYZgAAAG1JREFUeF51zL0NgzAUBODzBu8e5kciDRYLJK5SYrHCG4CGKeiYIgukyD7Zhzy5zumkT7ri8D+kOGFeJ1cXFh+ieBGUVAL92B/jTdCafc0E3XvjZxeQWvxBU4ya3GGoNmf1zsfPJj9fOQsCPbgA3nQNd+pfu7cAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJBAMAAAAIg/utAAAAElBMVEX///8AAACFhYXNzc0AAACurq5Nj6SiAAAAAnRSTlMAAHaTzTgAAAAtSURBVHheHYlBDQAwCMT6mIBpwAIGCAMD+Bez2x5N05RVcDzoCUp0yvb6o78vbIsGH6taynYAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJBAMAAAAIg/utAAAAElBMVEX///8AAACFhYXNzc0AAACurq5Nj6SiAAAAAnRSTlMAAHaTzTgAAAAtSURBVHheHYlBDQAwCMT6mIBpwAIGCAMD+Bez2x5N05RVcDzoCUp0yvb6o78vbIsGH6taynYAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAAABBAMAAAC8gyicAAAAHlBMVEWm0c1OqZOe2NCy4Nycysaq3M/e8OoxaGO25eFEb2+sa+moAAAAH0lEQVR4Xq3AgQAAAAwCsBSucIt4Ysgg8CQa/MGWjgVepwHJ0Al3/gAAAABJRU5ErkJggg==",
        "clove-export:FurniViewView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAAAFCAMAAADi4oeLAAAAb1BMVEUAAADj8+zp9vDs+PHD6d9McnHC6N7K6+Lr+PG95Nve8OrF6uHk8+wxaGPq9/Dr9/DJ6uFOqZPK5dzq9u/g8euq3M9GcXCozsXL6+K/6N5KdXSy4NxEb28xXF1KdXPJ6+JRrZdQdnXh8evI2NO15OB1BLdcAAAAAXRSTlMAQObYZgAAAL1JREFUeF6ljlcOAjEMRHH69k7t5f5nxEMQ2YBAWu2zNBrZH34LUBy3geUYrbUv8U3zzCV+AILDhwJOl8PTdLNKAkaptSQE4AbM6wZUZnOLNTATUJ4sQ44eoBIvg8OXQtLv9jAdoBowtSDDAbiB9wl409mqVlZSVlWOyhmr2pL31pXOlWiqP0O1GKA6Jk0RniTCgJpq4jJXlTrqOiJUZKRqCB9IkBDPdmoaVi3atr3e0umIych/OOd+C9yh+gCgsyFR3aA2+QAAAABJRU5ErkJggg==",
        "clove-export:FurniViewView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAAAFCAMAAADi4oeLAAAAS1BMVEUAAABIdHP////C6N7J6uHD6d9QdnXF6uG95NtIdHNKdXQxaGNGcXCf2NDM6N7g8eum0c3I6uHp9vDg8+3e8Oqq3M/A596z4t2s3NAcjH6cAAAAA3RSTlMAzQCEIm3dAAAAd0lEQVR4Xs3ORxbDIAwEUDkqNPfU+5/UGRNWWrHJ81/x0AiGynua1sf/7E3Pzn2eBzqrLvGLRVg4OgIhqKoIswswY9FPcB1AcfJ5/5BUrAic2mh7fdKNqDzR9OpVExGqLvHyVRNBsfxjli17VtWA0704Nh0fjQQHoh4ftDmbYwgAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJBAMAAAAIg/utAAAAElBMVEX///8AAACFhYXNzc0AAACurq5Nj6SiAAAAAnRSTlMAAHaTzTgAAAAtSURBVHheHYlBDQAwCMT6mIBpwAIGCAMD+Bez2x5N05RVcDzoCUp0yvb6o78vbIsGH6taynYAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJBAMAAAAIg/utAAAAElBMVEX///8AAACFhYXNzc0AAACurq5Nj6SiAAAAAnRSTlMAAHaTzTgAAAAtSURBVHheHYlBDQAwCMT6mIBpwAIGCAMD+Bez2x5N05RVcDzoCUp0yvb6o78vbIsGH6taynYAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAABGBAMAAACu3hJIAAAAHlBMVEX///////9VVVUAAACZZjN3d3fMmTOZmZnl/vpmZjMNp6LxAAAACnRSTlMAgAAAAAAAAAAAFfUYJwAAAPtJREFUeF7t1jFKQ1EQheF/ULA9Zwc26aMrSBGyD8EFSFZh6ZKtDIE74Lt4ByKZV57iLz6GyyM+AR52rztjW8AXABK/fWFDaAjs8xEgYktVV4FQ2AYO6bi1ii3wENjn41YC21cBfggO+TgPC3AJkI/zsABcCEjHSdgxkI6zsANBOv4ZtmGjBDZKYEMVsKEK2HAFbHg9rIhU+3EWdqiuhxXh9bAivB5WhL38YgVeDyvwelhRASsqYEUFrKiAFRWwUAELJbCUwHLvsCqBVQksVMBCCSwlsPx32Iad/91q2L7Yhu2noGGPp/fj6c0WL3r6yMbz8y1ebD8FDQt8AzI6TZ6RwF4AAAAAAElFTkSuQmCC",
        "clove-export:FurniViewView:9": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAMAAABhEH5lAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAA5UExURQAAANb3hvu9i3XYLoJAD9J0PrZcJ/y8i5hMIFKsHwIOAGw1DNGac/u5iqVlAP/PTv3Xov/osAAAAHD3XMEAAAATdFJOU////////////////////////wCyfdwIAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAhklEQVQoU2XQ7Q7CMAiF4ZfR1dUPWL3/izVQV6eeH036hJBweJ4D8Xx9RDgIlgVAFZICSlkQURUJTFhrQTPAJWBda92gtWvOBATVjdZi/aDYnXMnEqXWerv/UXlMIogTmSGqDbODzN3jFHe3QXs3cwd3s77njdATzXqfTQx8w6eJCT99jbwAngELKx+HkEsAAAAASUVORK5CYII=",
        "clove-export:FurniViewView:10": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAARCAMAAADaFm2tAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAASUExURQAAAOA8PKOjo7+/v1tbWwAAAK5aXIcAAAAGdFJOU///////ALO/pL8AAAAJcEhZcwAADsMAAA7DAcdvqGQAAABcSURBVBhXRY4BDsAwCAIp4P+/vIDdZtLU40wUkwL6zeQHzrmMBV5fACA1wMRIdgPMFFI7AXmtL7KB+FnKyX7L1w4aFGKdVQTgDhsMSIvpmaV7ap8j2vZ2tnvxNg9S3AKycrYS1QAAAABJRU5ErkJggg=="
    },
    "skins": {}
};

setSkinRegistryExtension("FurniViewView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const FurniViewView: FC<FurniViewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-furni-view-view ${ className }` }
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
