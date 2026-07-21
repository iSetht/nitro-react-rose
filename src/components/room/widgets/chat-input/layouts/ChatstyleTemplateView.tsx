/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ChatstyleTemplateViewSlot = "background_color" | "bubble_preview" | "chatstyle_region";

export interface ChatstyleTemplateViewProps
{
    className?: string;
    slots?: Partial<Record<ChatstyleTemplateViewSlot, ReactNode>>;
    visibility?: Partial<Record<ChatstyleTemplateViewSlot, boolean>>;
    captions?: Partial<Record<ChatstyleTemplateViewSlot, string>>;
    itemListOrder?: Partial<Record<ChatstyleTemplateViewSlot, ChatstyleTemplateViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "chatstyle_template",
    "width": 55,
    "height": 34,
    "nodes": [
        {
            "id": "0",
            "type": "region",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "55",
                "height": "34",
                "params": "17",
                "style": "0",
                "name": "chatstyle_region",
                "treshold": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "55",
                        "height": "34",
                        "params": "16",
                        "style": "2",
                        "name": "background_color"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "5",
                        "width": "55",
                        "height": "24",
                        "params": "3148816",
                        "style": "0",
                        "name": "bubble_preview"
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ChatstyleTemplateView: FC<ChatstyleTemplateViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-chatstyle-template-view ${ className }` }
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
