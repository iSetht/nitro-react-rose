/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type EntityViewSlot = "button" | "frame" | "header" | "icon" | "label" | "spacer" | "tab_content" | "text" | "title";

export interface EntityViewProps
{
    className?: string;
    slots?: Partial<Record<EntityViewSlot, ReactNode>>;
    visibility?: Partial<Record<EntityViewSlot, boolean>>;
    captions?: Partial<Record<EntityViewSlot, string>>;
    itemListOrder?: Partial<Record<EntityViewSlot, EntityViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "entity",
    "width": 127,
    "height": 164,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "127",
                "height": "164",
                "params": "1",
                "style": "6",
                "name": "frame",
                "color": "0xff74dbfa",
                "treshold": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist",
                    "attributes": {
                        "x": "7",
                        "y": "3",
                        "width": "116",
                        "height": "140",
                        "params": "8388752",
                        "style": "0",
                        "name": "tab_content",
                        "height_min": "40"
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
                            "id": "0.0.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "112",
                                "height": "31",
                                "params": "145",
                                "style": "0",
                                "name": "header",
                                "color": "0xff4f8e38",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "bitmap",
                                    "attributes": {
                                        "x": "-2",
                                        "y": "-5",
                                        "width": "31",
                                        "height": "34",
                                        "params": "1310720",
                                        "style": "0",
                                        "name": "icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "bitmap_asset_name",
                                            "value": "add_friends_icon_png",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "29",
                                        "y": "0",
                                        "width": "77",
                                        "height": "30",
                                        "params": "3148816",
                                        "style": "0",
                                        "name": "title",
                                        "caption": "%24%7Bfriend.bar.find.title%7D",
                                        "tags": "label"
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
                                            "value": "Ubuntu",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_size",
                                            "value": "12",
                                            "type": "uint"
                                        },
                                        {
                                            "key": "grid_fit_type",
                                            "value": "subpixel",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "headline_medium",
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
                            "id": "0.0.1",
                            "type": "text",
                            "attributes": {
                                "x": "0",
                                "y": "31",
                                "width": "112",
                                "height": "62",
                                "params": "16",
                                "style": "0",
                                "name": "text",
                                "caption": "%24%7Bfriend.bar.find.text%7D",
                                "color": "0xffffffffff",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "antialias_type",
                                    "value": "advanced",
                                    "type": "String"
                                },
                                {
                                    "key": "font_face",
                                    "value": "Ubuntu",
                                    "type": "String"
                                },
                                {
                                    "key": "font_size",
                                    "value": "12",
                                    "type": "uint"
                                },
                                {
                                    "key": "margin_left",
                                    "value": "2",
                                    "type": "int"
                                },
                                {
                                    "key": "margin_top",
                                    "value": "2",
                                    "type": "int"
                                },
                                {
                                    "key": "margin_right",
                                    "value": "2",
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
                            "id": "0.0.2",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "93",
                                "width": "1",
                                "height": "6",
                                "params": "16",
                                "style": "0",
                                "name": "spacer"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.3",
                            "type": "button_thick",
                            "attributes": {
                                "x": "0",
                                "y": "99",
                                "width": "111",
                                "height": "32",
                                "params": "131089",
                                "style": "3",
                                "name": "button",
                                "caption": "%24%7Bfriend.bar.find.button%7D",
                                "width_min": "111",
                                "width_max": "111"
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

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const EntityView: FC<EntityViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-entity-view ${ className }` }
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
