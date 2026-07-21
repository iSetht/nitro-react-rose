/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type HabboWindowAlertViewSlot = "_alert_button_cancel" | "_alert_button_custom" | "_alert_button_list" | "_alert_button_ok" | "_alert_frame" | "_alert_summary" | "DESCRIPTION";

export interface HabboWindowAlertViewProps
{
    className?: string;
    slots?: Partial<Record<HabboWindowAlertViewSlot, ReactNode>>;
    visibility?: Partial<Record<HabboWindowAlertViewSlot, boolean>>;
    captions?: Partial<Record<HabboWindowAlertViewSlot, string>>;
    itemListOrder?: Partial<Record<HabboWindowAlertViewSlot, HabboWindowAlertViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "habbo_window_alert",
    "width": 278,
    "height": 141,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "-1",
                "width": "278",
                "height": "141",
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
                        "x": "27",
                        "y": "14",
                        "width": "210",
                        "height": "57",
                        "params": "8388624",
                        "style": "0",
                        "name": "_alert_summary",
                        "caption": "Alert",
                        "tags": "DESCRIPTION",
                        "height_min": "57"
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
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "26",
                        "y": "81",
                        "width": "215",
                        "height": "24",
                        "params": "787664",
                        "style": "0",
                        "name": "_alert_button_list",
                        "caption": "Alert",
                        "color": "0x0ffff33",
                        "height_min": "22"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "32",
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
                            "id": "0.1.0",
                            "type": "link",
                            "attributes": {
                                "x": "0",
                                "y": "3",
                                "width": "51",
                                "height": "17",
                                "params": "131073",
                                "style": "0",
                                "name": "_alert_button_cancel",
                                "caption": "Cancel",
                                "treshold": "0",
                                "width_min": "50"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "center",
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
                            "id": "0.1.1",
                            "type": "button",
                            "attributes": {
                                "x": "83",
                                "y": "0",
                                "width": "50",
                                "height": "24",
                                "params": "131089",
                                "style": "3",
                                "name": "_alert_button_custom",
                                "caption": "Alert",
                                "width_min": "50"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.1.2",
                            "type": "button_thick",
                            "attributes": {
                                "x": "165",
                                "y": "0",
                                "width": "50",
                                "height": "24",
                                "params": "131089",
                                "style": "3",
                                "name": "_alert_button_ok",
                                "caption": "Ok",
                                "width_min": "50"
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

export const HabboWindowAlertView: FC<HabboWindowAlertViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-habbo-window-alert-view ${ className }` }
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

