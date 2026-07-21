/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ChatterConfigurationViewSlot = "auto_chat_checkbox" | "auto_chat_container" | "cancel_button" | "chat_delay_container" | "chat_delay_text" | "chat_text" | "configuration_items" | "help_link" | "markov_checkbox" | "markov_container" | "save_button";

export interface ChatterConfigurationViewProps
{
    className?: string;
    slots?: Partial<Record<ChatterConfigurationViewSlot, ReactNode>>;
    visibility?: Partial<Record<ChatterConfigurationViewSlot, boolean>>;
    captions?: Partial<Record<ChatterConfigurationViewSlot, string>>;
    itemListOrder?: Partial<Record<ChatterConfigurationViewSlot, ChatterConfigurationViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "chatter_configuration",
    "width": 278,
    "height": 369,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "278",
                "height": "369",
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
                        "width": "260",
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
                                "x": "31",
                                "y": "2",
                                "width": "199",
                                "height": "17",
                                "params": "786640",
                                "style": "100",
                                "caption": "%24%7Bbot.skill.chatter.configuration.title%7D"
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
                        "width": "247",
                        "height": "321",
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
                                "width": "183",
                                "height": "15",
                                "params": "16",
                                "style": "100",
                                "caption": "%24%7Bbot.skill.chatter.configuration.chat.text%7D"
                            },
                            "variables": [
                                {
                                    "key": "text_style",
                                    "value": "u_small",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xffffff",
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
                                "width": "246",
                                "height": "178",
                                "params": "1",
                                "style": "100",
                                "name": "chat_text",
                                "caption": "%24%7Bbot.skill.chatter.configuration.text.placeholder%7D"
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
                                    "key": "font_size",
                                    "value": "10",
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
                                    "key": "max_chars",
                                    "value": "1000",
                                    "type": "int"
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
                            "id": "0.1.2",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "197",
                                "width": "248",
                                "height": "22",
                                "params": "16",
                                "style": "100",
                                "name": "auto_chat_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.2.0",
                                    "type": "label",
                                    "attributes": {
                                        "x": "0",
                                        "y": "4",
                                        "width": "207",
                                        "height": "15",
                                        "params": "16",
                                        "style": "100",
                                        "caption": "%24%7Bbot.skill.chatter.configuration.automatic.chat%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "u_small",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.1.2.1",
                                    "type": "checkbox",
                                    "attributes": {
                                        "x": "209",
                                        "y": "1",
                                        "width": "39",
                                        "height": "21",
                                        "params": "17",
                                        "style": "100",
                                        "name": "auto_chat_checkbox",
                                        "treshold": "0",
                                        "height_min": "21",
                                        "height_max": "21"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.3",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "221",
                                "width": "248",
                                "height": "22",
                                "params": "16",
                                "style": "100",
                                "name": "markov_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.3.0",
                                    "type": "label",
                                    "attributes": {
                                        "x": "0",
                                        "y": "4",
                                        "width": "175",
                                        "height": "15",
                                        "params": "16",
                                        "style": "100",
                                        "caption": "%24%7Bbot.skill.chatter.configuration.markov%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "u_small",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.1.3.1",
                                    "type": "checkbox",
                                    "attributes": {
                                        "x": "209",
                                        "y": "1",
                                        "width": "39",
                                        "height": "21",
                                        "params": "17",
                                        "style": "100",
                                        "name": "markov_checkbox",
                                        "treshold": "0",
                                        "height_min": "21",
                                        "height_max": "21"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.4",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "245",
                                "width": "248",
                                "height": "22",
                                "params": "16",
                                "style": "100",
                                "name": "chat_delay_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.4.0",
                                    "type": "label",
                                    "attributes": {
                                        "x": "0",
                                        "y": "4",
                                        "width": "188",
                                        "height": "15",
                                        "params": "16",
                                        "style": "100",
                                        "caption": "%24%7Bbot.skill.chatter.configuration.chat.delay%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "u_small",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.1.4.1",
                                    "type": "input",
                                    "attributes": {
                                        "x": "215",
                                        "y": "3",
                                        "width": "31",
                                        "height": "15",
                                        "params": "1",
                                        "style": "100",
                                        "name": "chat_delay_text",
                                        "height_max": "21"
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
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "u_small",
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
                                }
                            ]
                        },
                        {
                            "id": "0.1.5",
                            "type": "link",
                            "attributes": {
                                "x": "0",
                                "y": "269",
                                "width": "250",
                                "height": "16",
                                "params": "1",
                                "style": "100",
                                "name": "help_link",
                                "caption": "%24%7Bbot.skill.chatter.configuration.help.link%7D",
                                "treshold": "0"
                            },
                            "variables": [
                                {
                                    "key": "text_color",
                                    "value": "0xbfbfff",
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
                            "id": "0.1.6",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "287",
                                "width": "246",
                                "height": "36",
                                "params": "16",
                                "style": "100"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.6.0",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "123",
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
                                            "id": "0.1.6.0.0",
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
                                            "id": "0.1.6.0.1",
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

export const ChatterConfigurationView: FC<ChatterConfigurationViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-chatter-configuration-view ${ className }` }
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
