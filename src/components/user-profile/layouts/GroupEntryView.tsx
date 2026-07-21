/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type GroupEntryViewSlot = "bg_region" | "bg_selected_bitmap" | "bg_unselected_bitmap" | "clear_favourite" | "group_entry_container" | "group_pic_bitmap" | "icon" | "make_favourite";

export interface GroupEntryViewProps
{
    className?: string;
    slots?: Partial<Record<GroupEntryViewSlot, ReactNode>>;
    visibility?: Partial<Record<GroupEntryViewSlot, boolean>>;
    captions?: Partial<Record<GroupEntryViewSlot, string>>;
    itemListOrder?: Partial<Record<GroupEntryViewSlot, GroupEntryViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "Group Entry",
    "width": 62,
    "height": 60,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "62",
                "height": "60",
                "params": "16",
                "style": "0",
                "name": "group_entry_container",
                "color": "0x0c9c9c9"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "62",
                        "height": "60",
                        "params": "16",
                        "style": "0",
                        "name": "bg_selected_bitmap"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "${image.library.questing.url}achievement_active.png",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "62",
                        "height": "60",
                        "params": "17",
                        "style": "0",
                        "name": "bg_unselected_bitmap"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "${image.library.questing.url}achievement_inactive.png",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "widget",
                    "attributes": {
                        "x": "11",
                        "y": "10",
                        "width": "40",
                        "height": "40",
                        "params": "16",
                        "style": "0",
                        "name": "group_pic_bitmap"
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
                    "id": "0.3",
                    "type": "region",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "62",
                        "height": "60",
                        "params": "17",
                        "style": "0",
                        "name": "bg_region",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.4",
                    "type": "region",
                    "attributes": {
                        "x": "1",
                        "y": "1",
                        "width": "18",
                        "height": "16",
                        "params": "81",
                        "style": "0",
                        "name": "clear_favourite",
                        "treshold": "0"
                    },
                    "variables": [
                        {
                            "key": "tool_tip_caption",
                            "value": "${group.clearfavourite}",
                            "type": "String"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "18",
                                "height": "16",
                                "params": "16",
                                "style": "0",
                                "name": "icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:GroupEntryView:0",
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
                        }
                    ]
                },
                {
                    "id": "0.5",
                    "type": "region",
                    "attributes": {
                        "x": "1",
                        "y": "1",
                        "width": "18",
                        "height": "16",
                        "params": "81",
                        "style": "0",
                        "name": "make_favourite",
                        "treshold": "0"
                    },
                    "variables": [
                        {
                            "key": "tool_tip_caption",
                            "value": "${group.makefavourite}",
                            "type": "String"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.5.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "18",
                                "height": "16",
                                "params": "16",
                                "style": "0",
                                "name": "icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:GroupEntryView:1",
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
                        }
                    ]
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:GroupEntryView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAQBAMAAADpKDJvAAAAFVBMVEX///8AAAAAAAD+FQAtLjH/akvQEQB7zg+4AAAAA3RSTlMAADNFpqXIAAAAYklEQVR4Xk3GsQ3EIAwFUAoWgA2w2OAbaoTZAHkCJO8/wsVckbzqha81QlyeCA6C8UzaXm2zTxWqd7vpbneAAr7aAZzpw0GHL4uZcfHVbmf6EokxJV+umOUu0aL0X6by7PUDcO0TZXsbdhsAAAAASUVORK5CYII=",
        "clove-export:GroupEntryView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAQBAMAAADpKDJvAAAAElBMVEX////e5PItLjHd3d3////AwMBzpBaGAAAAA3RSTlMAAJlzpe8+AAAAUElEQVR4Xn3MwRGAIAxEUbUCNxUI6SALFZAOGPpvxYnx6PhP77K7fbZLgZQzpAa10MFRG69Qc/pINR+PdqXTcjHZU9LXzBfoMqSE5RUqQr/dh00KXWQDsP0AAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("GroupEntryView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const GroupEntryView: FC<GroupEntryViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-group-entry-view ${ className }` }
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

