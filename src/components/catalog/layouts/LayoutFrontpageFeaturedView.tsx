/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type LayoutFrontpageFeaturedViewSlot = "bgBorder" | "ctlg_frontpage5" | "ctlg_txt2" | "EMBEDDED" | "event_catcher_region" | "featured_item_template" | "featuredItemsWidget" | "firstitem" | "item_image" | "item_title" | "itemlist_featured" | "redeem" | "redeemItemCodeWidget" | "text_container" | "voucher_code";

export interface LayoutFrontpageFeaturedViewProps
{
    className?: string;
    slots?: Partial<Record<LayoutFrontpageFeaturedViewSlot, ReactNode>>;
    visibility?: Partial<Record<LayoutFrontpageFeaturedViewSlot, boolean>>;
    captions?: Partial<Record<LayoutFrontpageFeaturedViewSlot, string>>;
    itemListOrder?: Partial<Record<LayoutFrontpageFeaturedViewSlot, LayoutFrontpageFeaturedViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "layout_frontpage_featured",
    "width": 552,
    "height": 460,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "552",
                "height": "460",
                "params": "16",
                "style": "0",
                "name": "ctlg_frontpage5"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "552",
                        "height": "460",
                        "params": "16400",
                        "style": "3",
                        "name": "featuredItemsWidget",
                        "tags": "EMBEDDED"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "scrollable_itemlist_vertical",
                            "attributes": {
                                "x": "192",
                                "y": "0",
                                "width": "360",
                                "height": "392",
                                "params": "16",
                                "style": "3",
                                "name": "itemlist_featured"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "7",
                                    "type": "int"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "360",
                                        "height": "126",
                                        "params": "16",
                                        "style": "3",
                                        "name": "featured_item_template"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "356",
                                                "height": "126",
                                                "params": "18",
                                                "style": "3",
                                                "name": "item_image"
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
                                            "id": "0.0.0.0.1",
                                            "type": "border",
                                            "attributes": {
                                                "x": "5",
                                                "y": "93",
                                                "width": "346",
                                                "height": "30",
                                                "params": "1198099",
                                                "style": "3",
                                                "name": "text_container",
                                                "color": "0x0333333",
                                                "blend": "0.5"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.1.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "5",
                                                        "y": "5",
                                                        "width": "340",
                                                        "width_max": "340",
                                                        "height": "24",
                                                        "params": "8388627",
                                                        "style": "3",
                                                        "name": "item_title",
                                                        "caption": ""
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "ubuntu_condensed_title",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "margin_right",
                                                            "value": "5",
                                                            "type": "int"
                                                        },
                                                        {
                                                            "key": "margin_bottom",
                                                            "value": "5",
                                                            "type": "int"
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
                                            "id": "0.0.0.0.2",
                                            "type": "region",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "360",
                                                "height": "126",
                                                "params": "17",
                                                "style": "3",
                                                "name": "event_catcher_region",
                                                "treshold": "0"
                                            },
                                            "variables": [],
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
                                "y": "0",
                                "width": "184",
                                "height": "460",
                                "params": "17",
                                "style": "3",
                                "name": "firstitem"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "184",
                                        "height": "460",
                                        "params": "1073741843",
                                        "style": "3",
                                        "name": "item_image"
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
                                    "id": "0.0.1.1",
                                    "type": "border",
                                    "attributes": {
                                        "x": "5",
                                        "y": "428",
                                        "width": "174",
                                        "height": "29",
                                        "params": "1198099",
                                        "style": "3",
                                        "name": "text_container",
                                        "color": "0x0333333",
                                        "blend": "0.5",
                                        "width_max": "174"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.1.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "5",
                                                "y": "0",
                                                "width": "174",
                                                "height": "29",
                                                "params": "8388627",
                                                "style": "3",
                                                "name": "item_title",
                                                "caption": "",
                                                "width_max": "174"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "ubuntu_condensed_title",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "margin_right",
                                                    "value": "5",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "margin_bottom",
                                                    "value": "5",
                                                    "type": "int"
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
                                    "type": "region",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "184",
                                        "height": "422",
                                        "params": "17",
                                        "style": "3",
                                        "name": "event_catcher_region",
                                        "treshold": "0"
                                    },
                                    "variables": [],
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
                        "x": "200",
                        "y": "399",
                        "width": "345",
                        "height": "61",
                        "params": "1040",
                        "style": "2",
                        "name": "bgBorder",
                        "color": "0x051bbee"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "formatted_text",
                            "attributes": {
                                "x": "10",
                                "y": "6",
                                "width": "272",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "name": "ctlg_txt2",
                                "caption": "%24%7Blorem.title%7D"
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
                            "id": "0.1.1",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "20",
                                "width": "345",
                                "height": "34",
                                "params": "16",
                                "style": "0",
                                "name": "redeemItemCodeWidget"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.1.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "10",
                                        "y": "5",
                                        "width": "216",
                                        "height": "25",
                                        "params": "16",
                                        "style": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.1.1.0.0",
                                            "type": "input",
                                            "attributes": {
                                                "x": "4",
                                                "y": "4",
                                                "width": "206",
                                                "height": "15",
                                                "params": "1",
                                                "style": "3",
                                                "name": "voucher_code"
                                            },
                                            "variables": [
                                                {
                                                    "key": "always_show_selection",
                                                    "value": "true",
                                                    "type": "Boolean"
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
                                    "id": "0.1.1.1",
                                    "type": "button",
                                    "attributes": {
                                        "x": "274",
                                        "y": "5",
                                        "width": "62",
                                        "height": "22",
                                        "params": "393361",
                                        "style": "3",
                                        "name": "redeem",
                                        "caption": "%24%7Bredeem%7D",
                                        "width_max": "100"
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

export const LayoutFrontpageFeaturedView: FC<LayoutFrontpageFeaturedViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-layout-frontpage-featured-view ${ className }` }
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

