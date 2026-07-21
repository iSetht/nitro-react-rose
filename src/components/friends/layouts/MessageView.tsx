/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type MessageViewSlot = "items" | "message" | "notification" | "title";

export interface MessageViewProps
{
    className?: string;
    slots?: Partial<Record<MessageViewSlot, ReactNode>>;
    visibility?: Partial<Record<MessageViewSlot, boolean>>;
    captions?: Partial<Record<MessageViewSlot, string>>;
    itemListOrder?: Partial<Record<MessageViewSlot, MessageViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "message",
    "width": 121,
    "height": 37,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "121",
                "height": "37",
                "params": "144",
                "style": "0",
                "name": "message",
                "color": "0xffff4c5832",
                "background": "true",
                "tags": "notification"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist_vertical",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "121",
                        "height": "31",
                        "params": "8388752",
                        "style": "0",
                        "name": "items"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "-1",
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
                            "id": "0.0.0",
                            "type": "text",
                            "attributes": {
                                "x": "2",
                                "y": "0",
                                "width": "120",
                                "height": "16",
                                "params": "16",
                                "style": "0",
                                "name": "title",
                                "caption": "Title"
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
                                    "value": "u_italic",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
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
                            "id": "0.0.1",
                            "type": "text",
                            "attributes": {
                                "x": "2",
                                "y": "15",
                                "width": "121",
                                "height": "16",
                                "params": "8388624",
                                "style": "0",
                                "name": "message",
                                "caption": "Message"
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
                                    "value": "u_bold",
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
                        }
                    ]
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const MessageView: FC<MessageViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-message-view ${ className }` }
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
