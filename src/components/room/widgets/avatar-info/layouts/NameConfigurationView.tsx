/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NameConfigurationViewSlot = "cancel_button" | "configuration_items" | "name_input" | "save_button";

export interface NameConfigurationViewProps
{
    className?: string;
    slots?: Partial<Record<NameConfigurationViewSlot, ReactNode>>;
    visibility?: Partial<Record<NameConfigurationViewSlot, boolean>>;
    captions?: Partial<Record<NameConfigurationViewSlot, string>>;
    itemListOrder?: Partial<Record<NameConfigurationViewSlot, NameConfigurationViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "name_configuration",
    "width": 209,
    "height": 119,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "209",
                "height": "119",
                "params": "33025",
                "style": "100",
                "color": "0x06e6b67"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "1",
                        "y": "1",
                        "width": "191",
                        "height": "20",
                        "params": "144",
                        "style": "100",
                        "color": "0xffff000000",
                        "background": "true"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "label",
                            "attributes": {
                                "x": "1",
                                "y": "2",
                                "width": "189",
                                "height": "17",
                                "params": "786640",
                                "style": "100",
                                "caption": "%24%7Bbot.skill.name.configuration.title%7D"
                            },
                            "variables": [
                                {
                                    "key": "text_style",
                                    "value": "u_bold",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
                                    "type": "hex"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "itemlist",
                    "attributes": {
                        "x": "7",
                        "y": "25",
                        "width": "183",
                        "height": "81",
                        "params": "16",
                        "style": "100",
                        "name": "configuration_items"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "2",
                            "type": "int"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "label",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "181",
                                "height": "15",
                                "params": "16",
                                "style": "100",
                                "caption": "%24%7Bbot.skill.name.configuration.new.name%7D"
                            },
                            "variables": [
                                {
                                    "key": "text_style",
                                    "value": "u_small",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xeeeeee",
                                    "type": "hex"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.1.1",
                            "type": "input",
                            "attributes": {
                                "x": "0",
                                "y": "17",
                                "width": "180",
                                "height": "18",
                                "params": "1",
                                "style": "100",
                                "name": "name_input"
                            },
                            "variables": [
                                {
                                    "key": "border",
                                    "value": "true",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "border_color",
                                    "value": "0xffffff",
                                    "type": "hex"
                                },
                                {
                                    "key": "etching_color",
                                    "value": "0x0",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
                                    "type": "hex"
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
                            "id": "0.1.2",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "37",
                                "width": "181",
                                "height": "36",
                                "params": "16",
                                "style": "100"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.2.0",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "58",
                                        "y": "7",
                                        "width": "124",
                                        "height": "35",
                                        "params": "262224",
                                        "style": "100"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "4",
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
                                            "id": "0.1.2.0.0",
                                            "type": "button_thick",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "60",
                                                "height": "28",
                                                "params": "131089",
                                                "style": "3",
                                                "name": "cancel_button",
                                                "caption": "%24%7Bcancel%7D",
                                                "width_max": "120"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.1.2.0.1",
                                            "type": "button_thick",
                                            "attributes": {
                                                "x": "64",
                                                "y": "0",
                                                "width": "60",
                                                "height": "28",
                                                "params": "393233",
                                                "style": "5",
                                                "name": "save_button",
                                                "caption": "%24%7Bsave%7D",
                                                "color": "0x03f9f3f",
                                                "width_min": "60",
                                                "width_max": "120"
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
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NameConfigurationView: FC<NameConfigurationViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-name-configuration-view ${ className }` }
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
