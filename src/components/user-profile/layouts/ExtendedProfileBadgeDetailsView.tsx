/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ExtendedProfileBadgeDetailsViewSlot = "BLEND_INVERT" | "BLEND_SUBTRACT" | "description" | "details_list" | "name" | "owner_count" | "rarity" | "rarity_border" | "rarity_tag" | "test";

export interface ExtendedProfileBadgeDetailsViewProps
{
    className?: string;
    slots?: Partial<Record<ExtendedProfileBadgeDetailsViewSlot, ReactNode>>;
    visibility?: Partial<Record<ExtendedProfileBadgeDetailsViewSlot, boolean>>;
    captions?: Partial<Record<ExtendedProfileBadgeDetailsViewSlot, string>>;
    itemListOrder?: Partial<Record<ExtendedProfileBadgeDetailsViewSlot, ExtendedProfileBadgeDetailsViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "extended_profile_badge_details",
    "width": 263,
    "height": 25,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "87",
                "y": "53",
                "width": "263",
                "height": "25",
                "params": "0",
                "style": "0",
                "name": "test"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist_vertical",
                    "attributes": {
                        "x": "0",
                        "y": "6",
                        "width": "263",
                        "height": "11",
                        "params": "8388624",
                        "style": "3",
                        "name": "details_list"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "3",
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
                            "id": "0.0.0",
                            "type": "text",
                            "attributes": {
                                "x": "8",
                                "y": "0",
                                "width": "250",
                                "height": "4",
                                "params": "16",
                                "style": "0",
                                "name": "name"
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
                                    "value": "Volter Bold",
                                    "type": "String"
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
                                    "key": "word_wrap",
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
                        },
                        {
                            "id": "0.0.1",
                            "type": "text",
                            "attributes": {
                                "x": "8",
                                "y": "7",
                                "width": "250",
                                "height": "4",
                                "params": "16",
                                "style": "0",
                                "name": "description",
                                "clipping": "false"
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
                                    "key": "word_wrap",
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
                        },
                        {
                            "id": "0.0.2",
                            "type": "border",
                            "attributes": {
                                "x": "8",
                                "y": "14",
                                "width": "92",
                                "height": "17",
                                "params": "16",
                                "style": "2",
                                "name": "rarity_tag",
                                "color": "0x0cccccc",
                                "visible": "false"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.2.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "5",
                                        "y": "2",
                                        "width": "81",
                                        "height": "13",
                                        "params": "4194320",
                                        "style": "0",
                                        "name": "rarity_border",
                                        "caption": "Unique%20badge",
                                        "tags": "BLEND_SUBTRACT"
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
                                            "value": "Volter Bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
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
                                    "id": "0.0.2.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "5",
                                        "y": "2",
                                        "width": "81",
                                        "height": "13",
                                        "params": "16",
                                        "style": "0",
                                        "name": "rarity",
                                        "caption": "Unique%20badge",
                                        "tags": "BLEND_INVERT"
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
                                            "value": "Volter Bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_style",
                                            "value": "bold",
                                            "type": "String"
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
                                }
                            ]
                        },
                        {
                            "id": "0.0.3",
                            "type": "text",
                            "attributes": {
                                "x": "8",
                                "y": "42",
                                "width": "250",
                                "height": "4",
                                "params": "16",
                                "style": "0",
                                "name": "owner_count",
                                "visible": "false"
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
                                    "key": "text_color",
                                    "value": "0x555555",
                                    "type": "hex"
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
                                    "key": "word_wrap",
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
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ExtendedProfileBadgeDetailsView: FC<ExtendedProfileBadgeDetailsViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-extended-profile-badge-details-view ${ className }` }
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

