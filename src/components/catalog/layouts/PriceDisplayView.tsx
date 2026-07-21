/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type PriceDisplayViewSlot = "amount_0" | "amount_1" | "price_box" | "spacing" | "unit_0" | "unit_1";

export interface PriceDisplayViewProps
{
    className?: string;
    slots?: Partial<Record<PriceDisplayViewSlot, ReactNode>>;
    visibility?: Partial<Record<PriceDisplayViewSlot, boolean>>;
    captions?: Partial<Record<PriceDisplayViewSlot, string>>;
    itemListOrder?: Partial<Record<PriceDisplayViewSlot, PriceDisplayViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "price_display",
    "width": 60,
    "height": 21,
    "nodes": [
        {
            "id": "0",
            "type": "itemlist_horizontal",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "60",
                "height": "21",
                "params": "147472",
                "style": "0",
                "name": "price_box"
            },
            "variables": [
                {
                    "key": "spacing",
                    "value": "1",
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
                        "width": "1",
                        "height": "1",
                        "params": "16",
                        "style": "3",
                        "name": "spacing"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "text",
                    "attributes": {
                        "x": "2",
                        "y": "1",
                        "width": "4",
                        "height": "4",
                        "params": "16",
                        "style": "0",
                        "name": "amount_0"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
                        },
                        {
                            "key": "font_size",
                            "value": "14",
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
                },
                {
                    "id": "0.2",
                    "type": "icon",
                    "attributes": {
                        "x": "7",
                        "y": "0",
                        "width": "22",
                        "height": "22",
                        "params": "3296272",
                        "style": "0",
                        "name": "unit_0"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.3",
                    "type": "text",
                    "attributes": {
                        "x": "30",
                        "y": "1",
                        "width": "4",
                        "height": "4",
                        "params": "16",
                        "style": "0",
                        "name": "amount_1"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
                        },
                        {
                            "key": "font_size",
                            "value": "14",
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
                },
                {
                    "id": "0.4",
                    "type": "icon",
                    "attributes": {
                        "x": "35",
                        "y": "0",
                        "width": "22",
                        "height": "22",
                        "params": "3295248",
                        "style": "0",
                        "name": "unit_1"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.5",
                    "type": "container",
                    "attributes": {
                        "x": "58",
                        "y": "0",
                        "width": "2",
                        "height": "1",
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const PriceDisplayView: FC<PriceDisplayViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-price-display-view ${ className }` }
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

