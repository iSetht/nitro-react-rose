/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type TotalPriceWidgetViewSlot = "amount_text_left" | "amount_text_right" | "currency_indicator_bitmap_left" | "currency_indicator_bitmap_right" | "header_text" | "plus" | "totalprice_container" | "totalprice_widget_border";

export interface TotalPriceWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<TotalPriceWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<TotalPriceWidgetViewSlot, boolean>>;
    captions?: Partial<Record<TotalPriceWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<TotalPriceWidgetViewSlot, TotalPriceWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "totalPriceWidget",
    "width": 180,
    "height": 25,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "180",
                "height": "25",
                "params": "16400",
                "style": "103",
                "name": "totalprice_widget_border"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "text",
                    "attributes": {
                        "x": "10",
                        "y": "3",
                        "width": "14",
                        "height": "17",
                        "params": "16",
                        "style": "3",
                        "name": "header_text",
                        "caption": "%3D",
                        "color": "0x00"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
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
                    "id": "0.1",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "49",
                        "y": "1",
                        "width": "128",
                        "height": "24",
                        "params": "409616",
                        "style": "3",
                        "name": "totalprice_container"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "text",
                            "attributes": {
                                "x": "0",
                                "y": "3",
                                "width": "38",
                                "height": "17",
                                "params": "262160",
                                "style": "3",
                                "name": "amount_text_left",
                                "caption": "00000"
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
                            "id": "0.1.1",
                            "type": "icon",
                            "attributes": {
                                "x": "38",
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
                            "id": "0.1.2",
                            "type": "text",
                            "attributes": {
                                "x": "60",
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
                            "id": "0.1.3",
                            "type": "text",
                            "attributes": {
                                "x": "68",
                                "y": "3",
                                "width": "38",
                                "height": "17",
                                "params": "262160",
                                "style": "3",
                                "name": "amount_text_right",
                                "caption": "00000"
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
                            "id": "0.1.4",
                            "type": "icon",
                            "attributes": {
                                "x": "106",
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
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const TotalPriceWidgetView: FC<TotalPriceWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-total-price-widget-view ${ className }` }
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

