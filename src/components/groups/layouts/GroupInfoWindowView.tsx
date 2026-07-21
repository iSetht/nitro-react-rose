/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type GroupInfoWindowViewSlot = "filter_members_input" | "footer_cont" | "footer_info_txt" | "group_logo" | "groups_info_window" | "header_cont" | "members_cont" | "next_page_button" | "pagina_number_input" | "pagina_text_end" | "pagina_text_start" | "previous_page_button" | "searching_icon" | "type_drop_menu";

export interface GroupInfoWindowViewProps
{
    className?: string;
    slots?: Partial<Record<GroupInfoWindowViewSlot, ReactNode>>;
    visibility?: Partial<Record<GroupInfoWindowViewSlot, boolean>>;
    captions?: Partial<Record<GroupInfoWindowViewSlot, string>>;
    itemListOrder?: Partial<Record<GroupInfoWindowViewSlot, GroupInfoWindowViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "Group info window",
    "width": 352,
    "height": 431,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "352",
                "height": "431",
                "params": "32769",
                "style": "3",
                "name": "groups_info_window",
                "caption": "%24%7Bgroup.members.title%7D",
                "color": "0xff418db0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "33",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "3",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "10",
                        "y": "0",
                        "width": "333",
                        "height": "77",
                        "params": "144",
                        "style": "0",
                        "name": "header_cont"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "widget",
                            "attributes": {
                                "x": "17",
                                "y": "22",
                                "width": "39",
                                "height": "39",
                                "params": "16",
                                "style": "0",
                                "name": "group_logo"
                            },
                            "variables": [
                                {
                                    "key": "widget_type",
                                    "value": "badge_image",
                                    "type": "String"
                                },
                                {
                                    "key": "badge_image:type",
                                    "value": "group",
                                    "type": "String"
                                },
                                {
                                    "key": "badge_image:pivot_point",
                                    "value": "center",
                                    "type": "String"
                                },
                                {
                                    "key": "badge_image:stretched_x",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "badge_image:stretched_y",
                                    "value": "false",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "dropmenu",
                            "attributes": {
                                "x": "78",
                                "y": "48",
                                "width": "243",
                                "height": "25",
                                "params": "145",
                                "style": "3",
                                "name": "type_drop_menu"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "input",
                            "attributes": {
                                "x": "78",
                                "y": "14",
                                "width": "214",
                                "height": "25",
                                "params": "129",
                                "style": "0",
                                "name": "filter_members_input",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "antialias_type",
                                    "value": "advanced",
                                    "type": "String"
                                },
                                {
                                    "key": "border",
                                    "value": "true",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "font_face",
                                    "value": "Ubuntu",
                                    "type": "String"
                                },
                                {
                                    "key": "font_size",
                                    "value": "13",
                                    "type": "uint"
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
                                    "key": "kerning",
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
                            "id": "0.0.3",
                            "type": "icon",
                            "attributes": {
                                "x": "300",
                                "y": "18",
                                "width": "15",
                                "height": "15",
                                "params": "16",
                                "style": "23",
                                "name": "searching_icon"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "10",
                        "y": "82",
                        "width": "333",
                        "height": "277",
                        "params": "2192",
                        "style": "0",
                        "name": "members_cont"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "10",
                        "y": "363",
                        "width": "333",
                        "height": "25",
                        "params": "1168",
                        "style": "0",
                        "name": "footer_cont"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "container_button",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "50",
                                "height": "25",
                                "params": "131089",
                                "style": "3",
                                "name": "previous_page_button",
                                "width_min": "50",
                                "width_max": "50"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.0.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "21",
                                        "y": "7",
                                        "width": "16",
                                        "height": "16",
                                        "params": "16",
                                        "style": "4",
                                        "color": "0x00"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.2.1",
                            "type": "container_button",
                            "attributes": {
                                "x": "283",
                                "y": "0",
                                "width": "50",
                                "height": "25",
                                "params": "131153",
                                "style": "3",
                                "name": "next_page_button",
                                "width_min": "50",
                                "width_max": "50"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.1.0",
                                    "type": "icon",
                                    "attributes": {
                                        "x": "24",
                                        "y": "7",
                                        "width": "17",
                                        "height": "16",
                                        "params": "16",
                                        "style": "5",
                                        "color": "0x00"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.2.2",
                            "type": "text",
                            "attributes": {
                                "x": "98",
                                "y": "4",
                                "width": "144",
                                "height": "17",
                                "params": "786448",
                                "style": "0",
                                "name": "footer_info_txt",
                                "caption": "%24%7Bgroup.members.pageinfo%7D",
                                "visible": "false"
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
                            "id": "0.2.3",
                            "type": "itemlist_horizontal",
                            "attributes": {
                                "x": "77",
                                "y": "4",
                                "width": "178",
                                "height": "25",
                                "params": "786640",
                                "style": "3"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "2",
                                    "type": "int"
                                },
                                {
                                    "key": "resize_on_item_update",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.2.3.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "135",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "pagina_text_start",
                                        "caption": "X%20matching%20users.%20Page%20",
                                        "blend": "0.7"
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
                                    "id": "0.2.3.1",
                                    "type": "input",
                                    "attributes": {
                                        "x": "137",
                                        "y": "0",
                                        "width": "21",
                                        "height": "17",
                                        "params": "1",
                                        "style": "3",
                                        "name": "pagina_number_input",
                                        "caption": "1",
                                        "background": "true"
                                    },
                                    "variables": [
                                        {
                                            "key": "border",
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
                                    "id": "0.2.3.2",
                                    "type": "text",
                                    "attributes": {
                                        "x": "160",
                                        "y": "0",
                                        "width": "18",
                                        "height": "17",
                                        "params": "16",
                                        "style": "3",
                                        "name": "pagina_text_end",
                                        "caption": "/%20Y",
                                        "blend": "0.7"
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
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const GroupInfoWindowView: FC<GroupInfoWindowViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-group-info-window-view ${ className }` }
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

