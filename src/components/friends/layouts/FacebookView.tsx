/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type FacebookViewSlot = "facebook" | "icon" | "name";

export interface FacebookViewProps
{
    className?: string;
    slots?: Partial<Record<FacebookViewSlot, ReactNode>>;
    visibility?: Partial<Record<FacebookViewSlot, boolean>>;
    captions?: Partial<Record<FacebookViewSlot, string>>;
    itemListOrder?: Partial<Record<FacebookViewSlot, FacebookViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "facebook",
    "width": 121,
    "height": 19,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "121",
                "height": "19",
                "params": "144",
                "style": "0",
                "name": "facebook",
                "color": "0xffff72893f",
                "background": "true"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "bitmap",
                    "attributes": {
                        "x": "1",
                        "y": "2",
                        "width": "14",
                        "height": "14",
                        "params": "16",
                        "style": "0",
                        "name": "icon"
                    },
                    "variables": [
                        {
                            "key": "handle_bitmap_disposing",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "bitmap_asset_name",
                            "value": "fb_icon_small_png",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "text",
                    "attributes": {
                        "x": "32",
                        "y": "-2",
                        "width": "87",
                        "height": "15",
                        "params": "8388752",
                        "style": "0",
                        "name": "name",
                        "caption": "Baz%20Bar%20Foo"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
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
                            "key": "sharpness",
                            "value": "80",
                            "type": "Number"
                        },
                        {
                            "key": "thickness",
                            "value": "-15",
                            "type": "Number"
                        },
                        {
                            "key": "word_wrap",
                            "value": "true",
                            "type": "Boolean"
                        }
                    ],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const FacebookView: FC<FacebookViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-facebook-view ${ className }` }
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
