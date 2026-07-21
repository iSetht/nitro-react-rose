/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ContextMenuWidgetViewSlot = "67" | "action" | "arrow_left" | "arrow_right" | "back" | "blow" | "border" | "button" | "buttons" | "change_looks" | "change_name" | "dance" | "dance_1" | "dance_2" | "dance_3" | "dance_4" | "dance_menu" | "dance_stop" | "decorate" | "effects" | "expressions" | "grid" | "handitem" | "icon" | "icon_vip" | "idle" | "jump" | "label" | "laugh" | "minimize" | "more" | "name" | "profile_link" | "sign_0" | "sign_1" | "sign_10" | "sign_11" | "sign_12" | "sign_13" | "sign_14" | "sign_15" | "sign_16" | "sign_17" | "sign_2" | "sign_3" | "sign_4" | "sign_5" | "sign_6" | "sign_7" | "sign_8" | "sign_9" | "sign_icon_13" | "sign_icon_14" | "sign_icon_15" | "sign_icon_16" | "sign_icon_17" | "sign_icon_heart" | "sign_icon_skull" | "signs" | "signs_grid" | "sit" | "stand" | "wave" | "wired_inspect";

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
    "height": 887,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "20",
                "y": "0",
                "width": "115",
                "height": "887",
                "params": "1048865",
                "style": "0",
                "color": "0x06e6b67",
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
                        "height": "877",
                        "params": "12582928",
                        "style": "0",
                        "name": "border",
                        "color": "0x06e6b67"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "7",
                                "width": "107",
                                "height": "16",
                                "params": "17",
                                "style": "0",
                                "name": "profile_link",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "13",
                                        "y": "0",
                                        "width": "80",
                                        "height": "16",
                                        "params": "208",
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
                                }
                            ]
                        },
                        {
                            "id": "0.0.1",
                            "type": "background",
                            "attributes": {
                                "x": "2",
                                "y": "27",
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
                            "id": "0.0.2",
                            "type": "itemlist",
                            "attributes": {
                                "x": "1",
                                "y": "28",
                                "width": "105",
                                "height": "827",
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
                                    "id": "0.0.2.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "change_name",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.0.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.0.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.avatar.change_name%7D"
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
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "27",
                                        "width": "103",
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
                                            "id": "0.0.2.1.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.1.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.avatar.decorate%7D"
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
                                },
                                {
                                    "id": "0.0.2.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "54",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "change_looks",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.2.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.2.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.myclothes%7D"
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
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "81",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "sit",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.3.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.3.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.sit%7D"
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
                                },
                                {
                                    "id": "0.0.2.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "108",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "stand",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.4.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.4.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.stand%7D"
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
                                },
                                {
                                    "id": "0.0.2.5",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "135",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "wave",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.5.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.5.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.wave%7D"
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
                                },
                                {
                                    "id": "0.0.2.6",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "162",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "blow",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.6.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.6.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.blow%7D"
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
                                                    "id": "0.0.2.6.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "88",
                                                        "y": "10",
                                                        "width": "15",
                                                        "height": "15",
                                                        "params": "80",
                                                        "style": "14",
                                                        "name": "icon_vip"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.7",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "189",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "67",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.7.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.7.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.expression_67%7D"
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
                                                    "id": "0.0.2.7.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "88",
                                                        "y": "10",
                                                        "width": "15",
                                                        "height": "15",
                                                        "params": "80",
                                                        "style": "14",
                                                        "name": "icon_vip"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.8",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "216",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "jump",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.8.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.8.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.jump%7D"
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
                                                    "id": "0.0.2.8.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "88",
                                                        "y": "10",
                                                        "width": "15",
                                                        "height": "15",
                                                        "params": "80",
                                                        "style": "14",
                                                        "name": "icon_vip"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.9",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "243",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "laugh",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.9.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.9.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.laugh%7D"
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
                                                    "id": "0.0.2.9.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "88",
                                                        "y": "10",
                                                        "width": "15",
                                                        "height": "15",
                                                        "params": "80",
                                                        "style": "14",
                                                        "name": "icon_vip"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.10",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "270",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "idle",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.10.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.10.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.idle%7D"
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
                                },
                                {
                                    "id": "0.0.2.11",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "297",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "expressions",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.11.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.11.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.expressions%7D"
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
                                                    "id": "0.0.2.11.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "92",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "5",
                                                        "name": "icon",
                                                        "tags": "arrow_right"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.12",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "324",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_menu",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.12.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.12.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance%7D"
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
                                                    "id": "0.0.2.12.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "92",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "5",
                                                        "name": "icon",
                                                        "tags": "arrow_right"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.13",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "351",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.13.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.13.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance%7D"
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
                                },
                                {
                                    "id": "0.0.2.14",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "378",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_stop",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.14.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.14.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance.stop%7D"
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
                                },
                                {
                                    "id": "0.0.2.15",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "405",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_1",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.15.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.15.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance1%7D"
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
                                },
                                {
                                    "id": "0.0.2.16",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "432",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_2",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.16.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.16.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance2%7D"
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
                                },
                                {
                                    "id": "0.0.2.17",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "459",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_3",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.17.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.17.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance3%7D"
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
                                },
                                {
                                    "id": "0.0.2.18",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "486",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "dance_4",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.18.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.18.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.dance4%7D"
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
                                },
                                {
                                    "id": "0.0.2.19",
                                    "type": "itemgrid_vertical",
                                    "attributes": {
                                        "x": "1",
                                        "y": "513",
                                        "width": "103",
                                        "height": "152",
                                        "params": "144",
                                        "style": "0",
                                        "name": "signs_grid",
                                        "tags": "grid"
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
                                        }
                                    ],
                                    "children": [
                                        {
                                            "id": "0.0.2.19.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "34",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_1"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.0.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.0.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "3",
                                                                "caption": "1"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_2"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.1.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.1.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "2"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_3"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.2.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.2.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "3"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.3",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "26",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_4"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.3.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.3.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "4"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.4",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "26",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_5"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.4.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.4.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "5"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.5",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "26",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_6"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.5.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.5.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "6"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.6",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "52",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_7"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.6.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.6.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "7"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.7",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "52",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_8"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.7.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.7.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "8"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.8",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "52",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_9"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.8.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.8.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "9"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.9",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "78",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_10"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.9.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.9.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "10"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.10",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "78",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_11"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.10.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.10.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_heart",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.11",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "78",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_12"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.11.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.11.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_skull",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.12",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "104",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_0"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.12.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.12.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "7",
                                                                "width": "39",
                                                                "height": "17",
                                                                "params": "2192",
                                                                "style": "3",
                                                                "caption": "0"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.13",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "104",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_13"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.13.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.13.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_13",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.14",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "104",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_15"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.14.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.14.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_15",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.15",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "130",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_14"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.15.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.15.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_14",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.16",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "130",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_17"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.16.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.16.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_17",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.19.17",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "130",
                                                "width": "33",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "sign_16"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.19.17.0",
                                                    "type": "container_button",
                                                    "attributes": {
                                                        "x": "-3",
                                                        "y": "-3",
                                                        "width": "39",
                                                        "height": "29",
                                                        "params": "17",
                                                        "style": "0",
                                                        "name": "button",
                                                        "color": "0x02d2a27"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.2.19.17.0.0",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "39",
                                                                "height": "29",
                                                                "params": "2192",
                                                                "style": "0",
                                                                "name": "sign_icon_16",
                                                                "tags": "icon"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        }
                                                    ]
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.20",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "666",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "signs",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.20.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.20.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.show.signs%7D"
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
                                                    "id": "0.0.2.20.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "92",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "5",
                                                        "name": "icon",
                                                        "tags": "arrow_right"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.21",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "693",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "back",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.21.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.21.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bgeneric.back%7D"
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
                                                    "id": "0.0.2.21.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "4",
                                                        "name": "icon",
                                                        "tags": "arrow_left"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.22",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "720",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "handitem",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.22.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.22.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bavatar.widget.drop_hand_item%7D"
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
                                },
                                {
                                    "id": "0.0.2.23",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "747",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "effects",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.23.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.23.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Bwidget.memenu.effects%7D"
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
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.24",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "774",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "more",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.24.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.24.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.link.more%7D"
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
                                                    "id": "0.0.2.24.0.1",
                                                    "type": "icon",
                                                    "attributes": {
                                                        "x": "92",
                                                        "y": "12",
                                                        "width": "5",
                                                        "height": "10",
                                                        "params": "16",
                                                        "style": "5",
                                                        "name": "icon",
                                                        "tags": "arrow_right"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.25",
                                    "type": "container",
                                    "attributes": {
                                        "x": "1",
                                        "y": "801",
                                        "width": "103",
                                        "height": "26",
                                        "params": "144",
                                        "style": "3",
                                        "name": "wired_inspect",
                                        "color": "0x00",
                                        "tags": "action"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.25.0",
                                            "type": "container_button",
                                            "attributes": {
                                                "x": "-3",
                                                "y": "-4",
                                                "width": "109",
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
                                                    "id": "0.0.2.25.0.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "9",
                                                        "width": "103",
                                                        "height": "16",
                                                        "params": "144",
                                                        "style": "0",
                                                        "name": "label",
                                                        "caption": "%24%7Binfostand.button.wired_inspect%7D"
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
                        },
                        {
                            "id": "0.0.3",
                            "type": "region",
                            "attributes": {
                                "x": "4",
                                "y": "855",
                                "width": "100",
                                "height": "18",
                                "params": "1041",
                                "style": "0",
                                "name": "minimize",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.3.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "45",
                                        "y": "7",
                                        "width": "13",
                                        "height": "10",
                                        "params": "16",
                                        "style": "7",
                                        "name": "icon"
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
