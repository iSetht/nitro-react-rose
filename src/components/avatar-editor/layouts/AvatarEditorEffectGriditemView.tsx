/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type AvatarEditorEffectGriditemViewSlot = "BG_COLOR" | "bitmap" | "BITMAP" | "duration_container" | "effect_amount" | "effect_amount_bg1" | "effect_amount_bg2" | "progress_bar";

export interface AvatarEditorEffectGriditemViewProps
{
    className?: string;
    slots?: Partial<Record<AvatarEditorEffectGriditemViewSlot, ReactNode>>;
    visibility?: Partial<Record<AvatarEditorEffectGriditemViewSlot, boolean>>;
    captions?: Partial<Record<AvatarEditorEffectGriditemViewSlot, string>>;
    itemListOrder?: Partial<Record<AvatarEditorEffectGriditemViewSlot, AvatarEditorEffectGriditemViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "avatar_editor_effect_griditem",
    "width": 50,
    "height": 50,
    "nodes": [
        {
            "id": "0",
            "type": "region",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "50",
                "height": "50",
                "params": "17",
                "style": "3",
                "treshold": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "50",
                        "height": "50",
                        "params": "16",
                        "style": "3",
                        "visible": "false",
                        "tags": "BG_COLOR"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "clove-export:AvatarEditorEffectGriditemView:0",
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
                    "type": "bitmap",
                    "attributes": {
                        "x": "5",
                        "y": "5",
                        "width": "40",
                        "height": "40",
                        "params": "3935440",
                        "style": "0",
                        "name": "bitmap",
                        "tags": "BITMAP",
                        "width_max": "50",
                        "height_max": "50"
                    },
                    "variables": [
                        {
                            "key": "handle_bitmap_disposing",
                            "value": "false",
                            "type": "Boolean"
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
                        },
                        {
                            "key": "fit_size_to_contents",
                            "value": "true",
                            "type": "Boolean"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "30",
                        "y": "2",
                        "width": "18",
                        "height": "14",
                        "params": "16",
                        "style": "0",
                        "name": "effect_amount_bg1",
                        "color": "0xffffdddddd",
                        "background": "true"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "container",
                            "attributes": {
                                "x": "1",
                                "y": "1",
                                "width": "16",
                                "height": "12",
                                "params": "16",
                                "style": "0",
                                "name": "effect_amount_bg2",
                                "color": "0xffff666666",
                                "background": "true"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.0.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "18",
                                        "height": "13",
                                        "params": "16",
                                        "style": "0",
                                        "name": "effect_amount",
                                        "caption": "99"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_color",
                                            "value": "0xeeeeee",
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
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.3",
                    "type": "container",
                    "attributes": {
                        "x": "4",
                        "y": "41",
                        "width": "42",
                        "height": "5",
                        "params": "16",
                        "style": "0",
                        "name": "duration_container",
                        "color": "0xffffdddddd",
                        "visible": "false",
                        "background": "true"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "1",
                                "y": "1",
                                "width": "40",
                                "height": "3",
                                "params": "16",
                                "style": "0",
                                "name": "progress_bar"
                            },
                            "variables": [
                                {
                                    "key": "handle_bitmap_disposing",
                                    "value": "false",
                                    "type": "Boolean"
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
                                },
                                {
                                    "key": "fit_size_to_contents",
                                    "value": "true",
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
        "clove-export:AvatarEditorEffectGriditemView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAQAAAC0NkA6AAAAqklEQVR4Ae3YQQrEQAhEUe9/G88xh6rZDiJNDfZvQmj+Pm+VRI2Pm5rCy3i40QiRn4MYQJZ8yCByncEMAQ9aEPlfC2ZOGExL5KCOMYgR0yM5b4FoI1IYgChMRXJfDSIMUUFybwURiugHSaA3IsIRxYAwushF3oTQL+P9QPrIuZ9WkMjhQSIw5Pxwx4+p/MDNrw78EsSvc/xiyq/Y/LHgCWePkvweeIoCjmpfoJTVJ77O484AAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("AvatarEditorEffectGriditemView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const AvatarEditorEffectGriditemView: FC<AvatarEditorEffectGriditemViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-avatar-editor-effect-griditem-view ${ className }` }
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
