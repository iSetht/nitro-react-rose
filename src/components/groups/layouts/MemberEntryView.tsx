/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type MemberEntryViewSlot = "action_link" | "action_link_region" | "admin_container" | "avatar_image" | "bg_region" | "block_region" | "group_entry_container" | "icon_admin_off" | "icon_admin_over" | "icon_close_down" | "icon_close_off" | "icon_close_over" | "icon_owner" | "member_since_txt" | "remove_region" | "user_name_txt";

export interface MemberEntryViewProps
{
    className?: string;
    slots?: Partial<Record<MemberEntryViewSlot, ReactNode>>;
    visibility?: Partial<Record<MemberEntryViewSlot, boolean>>;
    captions?: Partial<Record<MemberEntryViewSlot, string>>;
    itemListOrder?: Partial<Record<MemberEntryViewSlot, MemberEntryViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "Member Entry",
    "width": 164,
    "height": 35,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "164",
                "height": "35",
                "params": "16",
                "style": "0",
                "name": "group_entry_container",
                "color": "0x0cc0000",
                "background": "true"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "region",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "164",
                        "height": "35",
                        "params": "17",
                        "style": "0",
                        "name": "bg_region",
                        "color": "0x00",
                        "treshold": "0"
                    },
                    "variables": [
                        {
                            "key": "tool_tip_caption",
                            "value": "${group.members.showinfo}",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "widget",
                    "attributes": {
                        "x": "-3",
                        "y": "0",
                        "width": "33",
                        "height": "34",
                        "params": "1310736",
                        "style": "0",
                        "name": "avatar_image"
                    },
                    "variables": [
                        {
                            "key": "widget_type",
                            "value": "avatar_image",
                            "type": "String"
                        },
                        {
                            "key": "avatar_image:only_head",
                            "value": "true",
                            "type": "Boolean"
                        },
                        {
                            "key": "avatar_image:cropped",
                            "value": "true",
                            "type": "Boolean"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "text",
                    "attributes": {
                        "x": "33",
                        "y": "1",
                        "width": "77",
                        "height": "16",
                        "params": "16",
                        "style": "0",
                        "name": "user_name_txt",
                        "caption": "User%20name%20PH",
                        "color": "0x00"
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
                },
                {
                    "id": "0.3",
                    "type": "region",
                    "attributes": {
                        "x": "51",
                        "y": "14",
                        "width": "110",
                        "height": "18",
                        "params": "17",
                        "style": "0",
                        "name": "action_link_region",
                        "visible": "false",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "text",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "86",
                                "height": "16",
                                "params": "4194320",
                                "style": "0",
                                "name": "action_link",
                                "caption": "Action%20Name%20PH"
                            },
                            "variables": [
                                {
                                    "key": "antialias_type",
                                    "value": "advanced",
                                    "type": "String"
                                },
                                {
                                    "key": "auto_size",
                                    "value": "left",
                                    "type": "String"
                                },
                                {
                                    "key": "font_face",
                                    "value": "Ubuntu",
                                    "type": "String"
                                },
                                {
                                    "key": "font_size",
                                    "value": "11",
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
                                    "key": "underline",
                                    "value": "true",
                                    "type": "Boolean"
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
                        }
                    ]
                },
                {
                    "id": "0.4",
                    "type": "container",
                    "attributes": {
                        "x": "33",
                        "y": "15",
                        "width": "15",
                        "height": "13",
                        "params": "16",
                        "style": "0",
                        "name": "admin_container"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "15",
                                "height": "13",
                                "params": "16",
                                "style": "0",
                                "name": "icon_admin_off"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_admin_off.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.4.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "15",
                                "height": "13",
                                "params": "16",
                                "style": "0",
                                "name": "icon_admin_over"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_admin_over.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.5",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "34",
                        "y": "15",
                        "width": "15",
                        "height": "13",
                        "params": "16",
                        "style": "0",
                        "name": "icon_owner"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "${image.library.url}guilds/icon_owner.png",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.6",
                    "type": "region",
                    "attributes": {
                        "x": "130",
                        "y": "1",
                        "width": "17",
                        "height": "18",
                        "params": "81",
                        "style": "0",
                        "name": "block_region",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.6.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_down"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_down.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.6.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_over"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_over.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.6.2",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_off"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_off.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.7",
                    "type": "region",
                    "attributes": {
                        "x": "146",
                        "y": "1",
                        "width": "17",
                        "height": "18",
                        "params": "81",
                        "style": "0",
                        "name": "remove_region",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.7.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_down"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_down.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.7.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_over"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_over.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.7.2",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "17",
                                "height": "18",
                                "params": "16",
                                "style": "0",
                                "name": "icon_close_off"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/icon_close_off.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.8",
                    "type": "text",
                    "attributes": {
                        "x": "50",
                        "y": "15",
                        "width": "61",
                        "height": "15",
                        "params": "16",
                        "style": "0",
                        "name": "member_since_txt",
                        "caption": "Since%20Txt%20PH"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
                        },
                        {
                            "key": "text_color",
                            "value": "0x666666",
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
                            "key": "italic",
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const MemberEntryView: FC<MemberEntryViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-member-entry-view ${ className }` }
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

