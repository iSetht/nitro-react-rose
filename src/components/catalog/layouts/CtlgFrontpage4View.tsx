/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type CtlgFrontpage4ViewSlot = "bgBorder" | "ctlg_frontpage4" | "ctlg_teaserimg_1" | "ctlg_txt1" | "ctlg_txt2" | "redeem" | "redeemItemCodeWidget" | "voucher_code";

export interface CtlgFrontpage4ViewProps
{
    className?: string;
    slots?: Partial<Record<CtlgFrontpage4ViewSlot, ReactNode>>;
    visibility?: Partial<Record<CtlgFrontpage4ViewSlot, boolean>>;
    captions?: Partial<Record<CtlgFrontpage4ViewSlot, string>>;
    itemListOrder?: Partial<Record<CtlgFrontpage4ViewSlot, CtlgFrontpage4ViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "ctlg_frontpage4",
    "width": 360,
    "height": 460,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "360",
                "height": "460",
                "params": "2064",
                "style": "0",
                "name": "ctlg_frontpage4"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "246",
                        "y": "4",
                        "width": "103",
                        "height": "374",
                        "params": "16",
                        "style": "0",
                        "name": "ctlg_teaserimg_1"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "${image.library.url}catalogue/frontpage_teaser.gif",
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
                },
                {
                    "id": "0.1",
                    "type": "html",
                    "attributes": {
                        "x": "15",
                        "y": "10",
                        "width": "225",
                        "height": "380",
                        "params": "1",
                        "style": "3",
                        "name": "ctlg_txt1",
                        "caption": "%24%7Bloremipsum.html%7D",
                        "treshold": "0"
                    },
                    "variables": [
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
                        },
                        {
                            "key": "editable",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "selectable",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "editable",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "selectable",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "link_target",
                            "value": "internal",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "border",
                    "attributes": {
                        "x": "8",
                        "y": "397",
                        "width": "345",
                        "height": "61",
                        "params": "1040",
                        "style": "2",
                        "name": "bgBorder",
                        "color": "0x051bbee"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "formatted_text",
                            "attributes": {
                                "x": "10",
                                "y": "6",
                                "width": "272",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "name": "ctlg_txt2",
                                "caption": "%24%7Blorem.title%7D"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "left",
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
                            "id": "0.2.1",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "20",
                                "width": "345",
                                "height": "34",
                                "params": "16",
                                "style": "0",
                                "name": "redeemItemCodeWidget"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.1.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "10",
                                        "y": "5",
                                        "width": "216",
                                        "height": "25",
                                        "params": "16",
                                        "style": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.2.1.0.0",
                                            "type": "input",
                                            "attributes": {
                                                "x": "4",
                                                "y": "4",
                                                "width": "206",
                                                "height": "15",
                                                "params": "1",
                                                "style": "3",
                                                "name": "voucher_code"
                                            },
                                            "variables": [
                                                {
                                                    "key": "always_show_selection",
                                                    "value": "true",
                                                    "type": "Boolean"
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
                                    "id": "0.2.1.1",
                                    "type": "button",
                                    "attributes": {
                                        "x": "274",
                                        "y": "5",
                                        "width": "62",
                                        "height": "22",
                                        "params": "393361",
                                        "style": "3",
                                        "name": "redeem",
                                        "caption": "%24%7Bredeem%7D",
                                        "width_max": "100"
                                    },
                                    "variables": [],
                                    "children": []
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

export const CtlgFrontpage4View: FC<CtlgFrontpage4ViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-ctlg-frontpage4-view ${ className }` }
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

