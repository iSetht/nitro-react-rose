/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ChatfontsizeTemplateViewSlot = "background_color" | "chatfontsize_region" | "label";

export interface ChatfontsizeTemplateViewProps
{
    className?: string;
    slots?: Partial<Record<ChatfontsizeTemplateViewSlot, ReactNode>>;
    visibility?: Partial<Record<ChatfontsizeTemplateViewSlot, boolean>>;
    captions?: Partial<Record<ChatfontsizeTemplateViewSlot, string>>;
    itemListOrder?: Partial<Record<ChatfontsizeTemplateViewSlot, ChatfontsizeTemplateViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "chatfontsize_template",
    "width": 18,
    "height": 18,
    "nodes": [
        {
            "id": "0",
            "type": "region",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "18",
                "height": "18",
                "params": "17",
                "style": "0",
                "name": "chatfontsize_region",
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
                        "width": "18",
                        "height": "18",
                        "params": "144",
                        "style": "2",
                        "name": "background_color"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "text",
                    "attributes": {
                        "x": "4",
                        "y": "1",
                        "width": "9",
                        "height": "15",
                        "params": "4194320",
                        "style": "0",
                        "name": "label",
                        "caption": "S",
                        "treshold": "0"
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
                            "value": "10",
                            "type": "uint"
                        },
                        {
                            "key": "text_color",
                            "value": "0x333333",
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
                            "key": "bold",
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ChatfontsizeTemplateView: FC<ChatfontsizeTemplateViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-chatfontsize-template-view ${ className }` }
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
