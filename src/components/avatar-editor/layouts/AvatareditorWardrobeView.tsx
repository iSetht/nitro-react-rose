/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type AvatareditorWardrobeViewSlot = "another_column" | "get_button" | "get_figure" | "hc_icon" | "header" | "image" | "main_container" | "set_button" | "slot_template" | "slots_column_template" | "slots_columns_list" | "spacing" | "splitter";

export interface AvatareditorWardrobeViewProps
{
    className?: string;
    slots?: Partial<Record<AvatareditorWardrobeViewSlot, ReactNode>>;
    visibility?: Partial<Record<AvatareditorWardrobeViewSlot, boolean>>;
    captions?: Partial<Record<AvatareditorWardrobeViewSlot, string>>;
    itemListOrder?: Partial<Record<AvatareditorWardrobeViewSlot, AvatareditorWardrobeViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "avatareditor_wardrobe",
    "width": 182,
    "height": 490,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "182",
                "height": "490",
                "params": "16",
                "style": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "background",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "1",
                        "height": "490",
                        "params": "16",
                        "style": "0",
                        "name": "splitter",
                        "color": "0xffff000000",
                        "background": "true"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "182",
                        "height": "490",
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
                            "id": "0.1.0",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "6",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "name": "spacing"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.1.1",
                            "type": "container",
                            "attributes": {
                                "x": "6",
                                "y": "0",
                                "width": "168",
                                "height": "490",
                                "params": "16",
                                "style": "3",
                                "name": "main_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.1.0",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "0",
                                        "y": "19",
                                        "width": "186",
                                        "height": "23",
                                        "params": "786640",
                                        "style": "3",
                                        "name": "header"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "10",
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
                                            "id": "0.1.1.0.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "158",
                                                "height": "17",
                                                "params": "16",
                                                "style": "3",
                                                "caption": "%24%7Bavatareditor.wardrobe.title%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x83827e",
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
                                            "id": "0.1.1.0.1",
                                            "type": "icon",
                                            "attributes": {
                                                "x": "168",
                                                "y": "0",
                                                "width": "18",
                                                "height": "15",
                                                "params": "16",
                                                "style": "13",
                                                "name": "hc_icon"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.1.1.1",
                                    "type": "border",
                                    "attributes": {
                                        "x": "15",
                                        "y": "53",
                                        "width": "139",
                                        "height": "418",
                                        "params": "4194320",
                                        "style": "4",
                                        "color": "0x0cbcbcb"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.1.1.1.0",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "4",
                                                "y": "0",
                                                "width": "132",
                                                "height": "418",
                                                "params": "4194320",
                                                "style": "3",
                                                "name": "slots_columns_list"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "4",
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
                                                    "id": "0.1.1.1.0.0",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "3",
                                                        "width": "64",
                                                        "height": "412",
                                                        "params": "786449",
                                                        "style": "0",
                                                        "name": "slots_column_template"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "3",
                                                            "type": "int"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.1.1.1.0.0.0",
                                                            "type": "container",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "56",
                                                                "height": "56",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "slot_template"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.1.1.1.0.0.0.0",
                                                                    "type": "border",
                                                                    "attributes": {
                                                                        "x": "29",
                                                                        "y": "3",
                                                                        "width": "24",
                                                                        "height": "50",
                                                                        "params": "16",
                                                                        "style": "3",
                                                                        "color": "0x0666666",
                                                                        "blend": "0.3"
                                                                    },
                                                                    "variables": [],
                                                                    "children": []
                                                                },
                                                                {
                                                                    "id": "0.1.1.1.0.0.0.1",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "3",
                                                                        "y": "3",
                                                                        "width": "22",
                                                                        "height": "26",
                                                                        "params": "17",
                                                                        "style": "3",
                                                                        "name": "set_button",
                                                                        "treshold": "0"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.1.1.1.0.0.0.1.0",
                                                                            "type": "static_bitmap",
                                                                            "attributes": {
                                                                                "x": "0",
                                                                                "y": "9",
                                                                                "width": "22",
                                                                                "height": "15",
                                                                                "params": "16",
                                                                                "style": "5"
                                                                            },
                                                                            "variables": [
                                                                                {
                                                                                    "key": "asset_uri",
                                                                                    "value": "clove-export:AvatareditorWardrobeView:0",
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
                                                                    "id": "0.1.1.1.0.0.0.2",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "2",
                                                                        "y": "28",
                                                                        "width": "22",
                                                                        "height": "26",
                                                                        "params": "17",
                                                                        "style": "3",
                                                                        "name": "get_button",
                                                                        "treshold": "0"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.1.1.1.0.0.0.2.0",
                                                                            "type": "static_bitmap",
                                                                            "attributes": {
                                                                                "x": "0",
                                                                                "y": "0",
                                                                                "width": "22",
                                                                                "height": "15",
                                                                                "params": "16",
                                                                                "style": "4"
                                                                            },
                                                                            "variables": [
                                                                                {
                                                                                    "key": "asset_uri",
                                                                                    "value": "clove-export:AvatareditorWardrobeView:1",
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
                                                                    "id": "0.1.1.1.0.0.0.3",
                                                                    "type": "bitmap",
                                                                    "attributes": {
                                                                        "x": "30",
                                                                        "y": "4",
                                                                        "width": "22",
                                                                        "height": "48",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "image"
                                                                    },
                                                                    "variables": [],
                                                                    "children": []
                                                                },
                                                                {
                                                                    "id": "0.1.1.1.0.0.0.4",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "29",
                                                                        "y": "3",
                                                                        "width": "24",
                                                                        "height": "50",
                                                                        "params": "17",
                                                                        "style": "3",
                                                                        "name": "get_figure",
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
                                                    "id": "0.1.1.1.0.1",
                                                    "type": "itemlist_vertical",
                                                    "attributes": {
                                                        "x": "68",
                                                        "y": "3",
                                                        "width": "64",
                                                        "height": "412",
                                                        "params": "786449",
                                                        "style": "0",
                                                        "name": "another_column"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "3",
                                                            "type": "int"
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
                            "id": "0.1.2",
                            "type": "container",
                            "attributes": {
                                "x": "174",
                                "y": "0",
                                "width": "8",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "name": "spacing"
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
        "clove-export:AvatareditorWardrobeView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJCAYAAAD6reaeAAAAGElEQVQIW2NgwAH+QzFWQQokCAsgC+IHAAUbEu5aYzVoAAAAAElFTkSuQmCC",
        "clove-export:AvatareditorWardrobeView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAJCAYAAAD6reaeAAAAF0lEQVQI12NgIAL8h2IMgf/EC1AugQkAvVQS7i3unSIAAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("AvatareditorWardrobeView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const AvatareditorWardrobeView: FC<AvatareditorWardrobeViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-avatareditor-wardrobe-view ${ className }` }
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
