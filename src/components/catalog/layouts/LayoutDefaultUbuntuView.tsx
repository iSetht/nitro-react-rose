/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type LayoutDefaultUbuntuViewSlot = "activityPointDisplayWidget" | "amount_text_left" | "amount_text_right" | "builderWidget" | "button_less" | "button_more" | "colourGridWidget" | "container" | "currency_indicator_bitmap_left" | "currency_indicator_bitmap_right" | "discountContainer" | "E" | "EMBEDDED" | "icon_less" | "icon_more" | "itemGridWidget" | "limitedItemWidget" | "plus" | "productViewWidget" | "promo.info" | "purchaseWidget" | "quantityInput" | "quantityLabel" | "quantitySelection" | "soldLtdItemsWidget" | "specialInfoWidget" | "spinnerWidget" | "strike" | "text" | "text_header" | "text_value" | "thumbStar" | "total_left" | "total_right" | "totalprice_container" | "totalPriceWidget" | "unique_item_overlay_container";

export interface LayoutDefaultUbuntuViewProps
{
    className?: string;
    slots?: Partial<Record<LayoutDefaultUbuntuViewSlot, ReactNode>>;
    visibility?: Partial<Record<LayoutDefaultUbuntuViewSlot, boolean>>;
    captions?: Partial<Record<LayoutDefaultUbuntuViewSlot, string>>;
    itemListOrder?: Partial<Record<LayoutDefaultUbuntuViewSlot, LayoutDefaultUbuntuViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "layout_default_ubuntu",
    "width": 360,
    "height": 460,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "360",
                "height": "460",
                "params": "2064",
                "style": "0",
                "name": "container",
                "color": "0xffff00ff"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "label",
                    "attributes": {
                        "x": "2",
                        "y": "243",
                        "width": "122",
                        "height": "17",
                        "params": "16",
                        "style": "3",
                        "caption": "%24%7Bcatalog_selectproduct%7D",
                        "visible": "false"
                    },
                    "variables": [
                        {
                            "key": "text_style",
                            "value": "u_italic",
                            "type": "String"
                        },
                        {
                            "key": "text_color",
                            "value": "0x666666",
                            "type": "hex"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "240",
                        "params": "16",
                        "style": "2",
                        "name": "productViewWidget",
                        "tags": "E"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "245",
                        "width": "360",
                        "height": "155",
                        "params": "2064",
                        "style": "6",
                        "name": "itemGridWidget",
                        "tags": "E"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.3",
                    "type": "container",
                    "attributes": {
                        "x": "182",
                        "y": "245",
                        "width": "176",
                        "height": "155",
                        "params": "1040",
                        "style": "6",
                        "name": "colourGridWidget",
                        "visible": "false",
                        "tags": "E"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.4",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "430",
                        "width": "360",
                        "height": "30",
                        "params": "1040",
                        "style": "102",
                        "name": "purchaseWidget"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.5",
                    "type": "container",
                    "attributes": {
                        "x": "182",
                        "y": "2",
                        "width": "175",
                        "height": "25",
                        "params": "0",
                        "style": "0",
                        "name": "activityPointDisplayWidget"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.6",
                    "type": "container",
                    "attributes": {
                        "x": "109",
                        "y": "20",
                        "width": "142",
                        "height": "73",
                        "params": "16",
                        "style": "0",
                        "name": "specialInfoWidget"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.7",
                    "type": "container",
                    "attributes": {
                        "x": "186",
                        "y": "5",
                        "width": "174",
                        "height": "35",
                        "params": "0",
                        "style": "0",
                        "name": "limitedItemWidget"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.7.0",
                            "type": "widget",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "200",
                                "height": "40",
                                "params": "147472",
                                "style": "0",
                                "name": "unique_item_overlay_container"
                            },
                            "variables": [
                                {
                                    "key": "widget_type",
                                    "value": "limited_item_overlay_supply",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.8",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "425",
                        "width": "360",
                        "height": "30",
                        "params": "1024",
                        "style": "3",
                        "name": "soldLtdItemsWidget"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.9",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "405",
                        "width": "200",
                        "height": "25",
                        "params": "17424",
                        "style": "103",
                        "name": "spinnerWidget",
                        "tags": "EMBEDDED"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.9.0",
                            "type": "text",
                            "attributes": {
                                "x": "7",
                                "y": "5",
                                "width": "100",
                                "height": "15",
                                "params": "16",
                                "style": "3",
                                "name": "text_header",
                                "caption": "%24%7Bcatalog.bundlewidget.spinner.select.amount%7D",
                                "color": "0x00",
                                "visible": "false",
                                "width_max": "100"
                            },
                            "variables": [
                                {
                                    "key": "text_color",
                                    "value": "0x666666",
                                    "type": "hex"
                                },
                                {
                                    "key": "margin_right",
                                    "value": "4",
                                    "type": "int"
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
                            "id": "0.9.1",
                            "type": "container_button",
                            "attributes": {
                                "x": "139",
                                "y": "13",
                                "width": "14",
                                "height": "14",
                                "params": "1",
                                "style": "3",
                                "name": "button_less",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.9.1.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "2",
                                        "y": "4",
                                        "width": "13",
                                        "height": "12",
                                        "params": "16",
                                        "style": "7",
                                        "name": "icon_less",
                                        "color": "0x00"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.9.2",
                            "type": "container_button",
                            "attributes": {
                                "x": "139",
                                "y": "-1",
                                "width": "14",
                                "height": "15",
                                "params": "1",
                                "style": "3",
                                "name": "button_more",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.9.2.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "2",
                                        "y": "4",
                                        "width": "11",
                                        "height": "11",
                                        "params": "16",
                                        "style": "6",
                                        "name": "icon_more",
                                        "color": "0x00"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.9.3",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "200",
                                "height": "25",
                                "params": "16",
                                "style": "3",
                                "name": "quantitySelection"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.9.3.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "3",
                                        "width": "100",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "quantityLabel",
                                        "caption": "%24%7Bcatalog.bundlewidget.quantity%7D",
                                        "color": "0x00",
                                        "width_max": "100"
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
                                            "key": "margin_right",
                                            "value": "4",
                                            "type": "int"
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
                                    "id": "0.9.3.1",
                                    "type": "border",
                                    "attributes": {
                                        "x": "65",
                                        "y": "0",
                                        "width": "135",
                                        "height": "25",
                                        "params": "16",
                                        "style": "3",
                                        "name": "discountContainer",
                                        "color": "0x092d27c",
                                        "visible": "false"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.9.3.1.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "108",
                                                "y": "-2",
                                                "width": "30",
                                                "height": "30",
                                                "params": "0",
                                                "style": "3",
                                                "name": "thumbStar"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:LayoutDefaultUbuntuView:0",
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
                                            "id": "0.9.3.1.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "28",
                                                "y": "5",
                                                "width": "82",
                                                "height": "15",
                                                "params": "16",
                                                "style": "3",
                                                "name": "promo.info",
                                                "caption": "%24%7Bshop.bonus.items.count%7D",
                                                "color": "0x00",
                                                "width_max": "82"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "10",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "4",
                                                    "type": "int"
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.9.3.2",
                                    "type": "border",
                                    "attributes": {
                                        "x": "65",
                                        "y": "0",
                                        "width": "30",
                                        "height": "25",
                                        "params": "16",
                                        "style": "0",
                                        "name": "quantityInput"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.9.3.2.0",
                                            "type": "input",
                                            "attributes": {
                                                "x": "3",
                                                "y": "5",
                                                "width": "22",
                                                "height": "15",
                                                "params": "1",
                                                "style": "3",
                                                "name": "text_value",
                                                "caption": "1",
                                                "color": "0x00"
                                            },
                                            "variables": [
                                                {
                                                    "key": "text_style",
                                                    "value": "u_small",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "4",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "restrict",
                                                    "value": "0123456789",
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
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.10",
                    "type": "container",
                    "attributes": {
                        "x": "180",
                        "y": "405",
                        "width": "180",
                        "height": "25",
                        "params": "17424",
                        "style": "103",
                        "name": "totalPriceWidget",
                        "tags": "EMBEDDED"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.10.0",
                            "type": "text",
                            "attributes": {
                                "x": "20",
                                "y": "3",
                                "width": "158",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "caption": "%24%7Bcatalog.bundlewidget.price%7D",
                                "color": "0x00"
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
                                    "key": "margin_right",
                                    "value": "4",
                                    "type": "int"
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
                            "id": "0.10.1",
                            "type": "itemlist_horizontal",
                            "attributes": {
                                "x": "85",
                                "y": "1",
                                "width": "92",
                                "height": "24",
                                "params": "409616",
                                "style": "3",
                                "name": "totalprice_container"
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
                                    "id": "0.10.1.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "10",
                                        "height": "20",
                                        "params": "147472",
                                        "style": "3",
                                        "name": "total_left"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.10.1.0.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "3",
                                                "width": "10",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "name": "text",
                                                "caption": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "grid_fit_type",
                                                    "value": "subpixel",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x999999",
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
                                            "id": "0.10.1.0.1",
                                            "type": "background",
                                            "attributes": {
                                                "x": "0",
                                                "y": "10",
                                                "width": "10",
                                                "height": "2",
                                                "params": "16",
                                                "style": "3",
                                                "name": "strike",
                                                "color": "0xffffff0000",
                                                "background": "true"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.10.1.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "10",
                                        "y": "3",
                                        "width": "10",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "amount_text_left",
                                        "caption": "0"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "grid_fit_type",
                                            "value": "subpixel",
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
                                    "id": "0.10.1.2",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "20",
                                        "y": "1",
                                        "width": "22",
                                        "height": "22",
                                        "params": "16",
                                        "style": "34",
                                        "name": "currency_indicator_bitmap_left"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.10.1.3",
                                    "type": "text",
                                    "attributes": {
                                        "x": "42",
                                        "y": "3",
                                        "width": "8",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "plus",
                                        "caption": "+"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "margin_left",
                                            "value": "-2",
                                            "type": "int"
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
                                    "id": "0.10.1.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "50",
                                        "y": "0",
                                        "width": "10",
                                        "height": "20",
                                        "params": "147472",
                                        "style": "3",
                                        "name": "total_right"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.10.1.4.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "3",
                                                "width": "10",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "name": "text",
                                                "caption": "0"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "grid_fit_type",
                                                    "value": "subpixel",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x999999",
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
                                            "id": "0.10.1.4.1",
                                            "type": "background",
                                            "attributes": {
                                                "x": "0",
                                                "y": "10",
                                                "width": "10",
                                                "height": "2",
                                                "params": "16",
                                                "style": "3",
                                                "name": "strike",
                                                "color": "0xffffff0000",
                                                "background": "true"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.10.1.5",
                                    "type": "text",
                                    "attributes": {
                                        "x": "60",
                                        "y": "3",
                                        "width": "10",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "amount_text_right",
                                        "caption": "0"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "grid_fit_type",
                                            "value": "subpixel",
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
                                    "id": "0.10.1.6",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "70",
                                        "y": "1",
                                        "width": "22",
                                        "height": "22",
                                        "params": "16",
                                        "style": "34",
                                        "name": "currency_indicator_bitmap_right"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.11",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "400",
                        "width": "360",
                        "height": "60",
                        "params": "1040",
                        "style": "3",
                        "name": "builderWidget"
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
        "clove-export:LayoutDefaultUbuntuView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAdCAMAAABhTZc9AAAAPFBMVEWzxs3p6eGU0YAAAADezSzdzizv1zD5zYy5rSTw1zD6zYy6riTdzCz6zoz////5zYvw2DD/+Kf/+KX/+KYYyUddAAAAA3RSTlMAAAD6dsTeAAABGklEQVR4Xn3RCW6FMAwE0LbjJRv87f537TiGpnypNRIKesxgiY/r4OOfgf3BAFEeFXl8VwHMHmZAXfp1DOz1NFE1E3tTMCBCi5uoAfit8noSwsgsuF/UMiTAzIv9KADTMZNwsHiVhzIzUafmKZbPZnQLBMcdpGAlptYauea3zb0BCLZDIWd027w5duqQewlm0qJMQWnbobLvtZLRe9Uj2xq7U8euRuZOxSSzHG+pKrXgM75bJs+NvYWqykQq2YTP8FvzzTfqYNSIp3KwRiMcms29kuduBBL5bAbQCylN8qpAKgclhDzyLSJ7l869NX/vECtLs7wzEWyWtUvzR91judqLJV0VYD070Zeeh+hC6ZHDu+aQE5Ze+fr4DUAMDF48ZpGlAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("LayoutDefaultUbuntuView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const LayoutDefaultUbuntuView: FC<LayoutDefaultUbuntuViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-layout-default-ubuntu-view ${ className }` }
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

