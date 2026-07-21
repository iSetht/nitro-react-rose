/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type PurchaseWidgetViewSlot = "buy_button" | "default_buttons" | "gift_button" | "purchase_label" | "selection_information";

export interface PurchaseWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<PurchaseWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<PurchaseWidgetViewSlot, boolean>>;
    captions?: Partial<Record<PurchaseWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<PurchaseWidgetViewSlot, PurchaseWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "purchaseWidget",
    "width": 360,
    "height": 30,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "360",
                "height": "30",
                "params": "16",
                "style": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "30",
                        "params": "16",
                        "style": "6",
                        "name": "selection_information",
                        "blend": "0.5"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "text",
                            "attributes": {
                                "x": "10",
                                "y": "5",
                                "width": "341",
                                "height": "19",
                                "params": "16",
                                "style": "3",
                                "caption": "%24%7Bcatalog.purchase.select.info%7D"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "center",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0x666666",
                                    "type": "hex"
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
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "3",
                        "width": "360",
                        "height": "25",
                        "params": "16",
                        "style": "0",
                        "name": "default_buttons",
                        "visible": "false"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "container_button",
                            "attributes": {
                                "x": "185",
                                "y": "0",
                                "width": "170",
                                "height": "24",
                                "params": "17",
                                "style": "3",
                                "name": "buy_button",
                                "color": "0x0aa00",
                                "width_min": "170",
                                "width_max": "170",
                                "height_min": "24",
                                "height_max": "24"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "3",
                                        "width": "160",
                                        "height": "17",
                                        "params": "786448",
                                        "style": "3",
                                        "name": "purchase_label",
                                        "caption": "%24%7Bcatalog.purchase_confirmation.buy%7D",
                                        "width_min": "160",
                                        "width_max": "160"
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
                        },
                        {
                            "id": "0.1.1",
                            "type": "button",
                            "attributes": {
                                "x": "5",
                                "y": "0",
                                "width": "170",
                                "height": "24",
                                "params": "131089",
                                "style": "3",
                                "name": "gift_button",
                                "caption": "%24%7Bcatalog.purchase_confirmation.gift%7D",
                                "width_min": "170",
                                "width_max": "170",
                                "height_min": "24",
                                "height_max": "24"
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

export const PurchaseWidgetView: FC<PurchaseWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-purchase-widget-view ${ className }` }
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

