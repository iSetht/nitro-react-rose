/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type HabboWindowConfirmViewSlot = "_alert_button_cancel" | "_alert_button_ok" | "_alert_description" | "_alert_frame" | "DESCRIPTION" | "OK";

export interface HabboWindowConfirmViewProps
{
    className?: string;
    slots?: Partial<Record<HabboWindowConfirmViewSlot, ReactNode>>;
    visibility?: Partial<Record<HabboWindowConfirmViewSlot, boolean>>;
    captions?: Partial<Record<HabboWindowConfirmViewSlot, string>>;
    itemListOrder?: Partial<Record<HabboWindowConfirmViewSlot, HabboWindowConfirmViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "habbo_window_confirm",
    "width": 300,
    "height": 165,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "300",
                "height": "165",
                "params": "32769",
                "style": "3",
                "name": "_alert_frame",
                "caption": "Alert",
                "color": "0xff418db0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "25",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "7",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "text",
                    "attributes": {
                        "x": "16",
                        "y": "14",
                        "width": "253",
                        "height": "72",
                        "params": "8388624",
                        "style": "100",
                        "name": "_alert_description",
                        "caption": "Alert",
                        "tags": "DESCRIPTION",
                        "height_min": "72"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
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
                    "id": "0.1",
                    "type": "link",
                    "attributes": {
                        "x": "20",
                        "y": "102",
                        "width": "100",
                        "height": "17",
                        "params": "132097",
                        "style": "3",
                        "name": "_alert_button_cancel",
                        "caption": "%24%7Bgeneric.cancel%7D",
                        "treshold": "0"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "center",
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
                    "id": "0.2",
                    "type": "button_thick",
                    "attributes": {
                        "x": "196",
                        "y": "98",
                        "width": "50",
                        "height": "28",
                        "params": "918545",
                        "style": "3",
                        "name": "_alert_button_ok",
                        "caption": "%24%7Bgeneric.ok%7D",
                        "color": "0x0efefef",
                        "tags": "OK",
                        "width_min": "50"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const HabboWindowConfirmView: FC<HabboWindowConfirmViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-habbo-window-confirm-view ${ className }` }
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

