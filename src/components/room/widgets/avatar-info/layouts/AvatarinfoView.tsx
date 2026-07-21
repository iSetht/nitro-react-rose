/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type AvatarinfoViewSlot = "border" | "change_name_container" | "name" | "pen_icon" | "relationship_status";

export interface AvatarinfoViewProps
{
    className?: string;
    slots?: Partial<Record<AvatarinfoViewSlot, ReactNode>>;
    visibility?: Partial<Record<AvatarinfoViewSlot, boolean>>;
    captions?: Partial<Record<AvatarinfoViewSlot, string>>;
    itemListOrder?: Partial<Record<AvatarinfoViewSlot, AvatarinfoViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "avatarinfo",
    "width": 129,
    "height": 39,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "129",
                "height": "39",
                "params": "1",
                "style": "5",
                "name": "border",
                "color": "0x03d3d3d"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "2",
                        "y": "4",
                        "width": "16",
                        "height": "14",
                        "params": "16",
                        "style": "100",
                        "name": "relationship_status"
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
                },
                {
                    "id": "0.1",
                    "type": "text",
                    "attributes": {
                        "x": "16",
                        "y": "3",
                        "width": "81",
                        "height": "16",
                        "params": "4194320",
                        "style": "0",
                        "name": "name",
                        "caption": "my_name_here"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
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
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "19",
                        "width": "123",
                        "height": "18",
                        "params": "209",
                        "style": "0",
                        "name": "change_name_container",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "text",
                            "attributes": {
                                "x": "20",
                                "y": "0",
                                "width": "106",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "caption": "%24%7Bwidget.avatar.change_name%7D"
                            },
                            "variables": [
                                {
                                    "key": "font_size",
                                    "value": "10",
                                    "type": "uint"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xfac200",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_style",
                                    "value": "u_italic",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "underline",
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
                            "id": "0.2.1",
                            "type": "bitmap",
                            "attributes": {
                                "x": "7",
                                "y": "1",
                                "width": "12",
                                "height": "12",
                                "params": "16",
                                "style": "0",
                                "name": "pen_icon"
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

export const AvatarinfoView: FC<AvatarinfoViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-avatarinfo-view ${ className }` }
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
