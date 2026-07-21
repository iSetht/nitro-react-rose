/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ContextMenuWidgetViewSlot = "action" | "border" | "button" | "buttons" | "decorate" | "label";

export interface ContextMenuWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<ContextMenuWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<ContextMenuWidgetViewSlot, boolean>>;
    captions?: Partial<Record<ContextMenuWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<ContextMenuWidgetViewSlot, ContextMenuWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "context_menu_widget",
    "width": 115,
    "height": 49,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "376",
                "width": "115",
                "height": "49",
                "params": "1048865",
                "style": "0",
                "color": "0x06e6b67",
                "blend": "0.5",
                "treshold": "0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "4",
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
                        "width": "107",
                        "height": "76",
                        "params": "12582928",
                        "style": "0",
                        "name": "border",
                        "color": "0x06e6b67"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "background",
                            "attributes": {
                                "x": "2",
                                "y": "7",
                                "width": "103",
                                "height": "1",
                                "params": "144",
                                "style": "0",
                                "color": "0xffff000000",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "2",
                                "y": "7",
                                "width": "103",
                                "height": "26",
                                "params": "8519888",
                                "style": "0",
                                "name": "buttons"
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
                                    "id": "0.0.1.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "101",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "decorate",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.0.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "107",
                                                "height": "35",
                                                "params": "2193",
                                                "style": "3",
                                                "name": "button",
                                                "color": "0x02d2a27",
                                                "tags": "action"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.0.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "101",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.avatar.stop_decorating%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "center",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_color",
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_regular",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "mouse_wheel_enabled",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "sharpness",
                                                            "value": "80",
                                                            "type": "Number"
                                                        },
                                                        {
                                                            "key": "thickness",
                                                            "value": "-15",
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
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ContextMenuWidgetView: FC<ContextMenuWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-context-menu-widget-view ${ className }` }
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
