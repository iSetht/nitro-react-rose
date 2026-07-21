/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NoGroupsViewSlot = "ext_profile_grouppic" | "group_base_icon" | "no_groups_caption" | "no_groups_cont" | "no_groups_info" | "view_groups_button";

export interface NoGroupsViewProps
{
    className?: string;
    slots?: Partial<Record<NoGroupsViewSlot, ReactNode>>;
    visibility?: Partial<Record<NoGroupsViewSlot, boolean>>;
    captions?: Partial<Record<NoGroupsViewSlot, string>>;
    itemListOrder?: Partial<Record<NoGroupsViewSlot, NoGroupsViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "no_groups",
    "width": 343,
    "height": 214,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "343",
                "height": "214",
                "params": "16",
                "style": "0",
                "name": "no_groups_cont"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "text",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "125",
                        "height": "17",
                        "params": "16",
                        "style": "0",
                        "name": "no_groups_caption",
                        "caption": "No%20groups%20caption%20PH",
                        "color": "0x00"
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
                    "id": "0.1",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "15",
                        "y": "21",
                        "width": "311",
                        "height": "136",
                        "params": "16",
                        "style": "0",
                        "name": "ext_profile_grouppic"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "${image.library.url}guilds/ext_profile_grouppic.png",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "text",
                    "attributes": {
                        "x": "0",
                        "y": "164",
                        "width": "174",
                        "height": "17",
                        "params": "16",
                        "style": "0",
                        "name": "no_groups_info",
                        "caption": "%24%7Bextendedprofile.nogroups.info%7D",
                        "color": "0x00"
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
                    "id": "0.3",
                    "type": "container_button",
                    "attributes": {
                        "x": "62",
                        "y": "184",
                        "width": "216",
                        "height": "30",
                        "params": "17",
                        "style": "0",
                        "name": "view_groups_button"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "11",
                                "y": "7",
                                "width": "24",
                                "height": "17",
                                "params": "16",
                                "style": "0",
                                "name": "group_base_icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "${image.library.url}guilds/group_base_icon.png",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.3.1",
                            "type": "text",
                            "attributes": {
                                "x": "42",
                                "y": "6",
                                "width": "215",
                                "height": "17",
                                "params": "16",
                                "style": "0",
                                "caption": "%24%7Bextendedprofile.nogroups.viewgroups%7D",
                                "color": "0x00"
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
                        }
                    ]
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NoGroupsView: FC<NoGroupsViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-no-groups-view ${ className }` }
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

