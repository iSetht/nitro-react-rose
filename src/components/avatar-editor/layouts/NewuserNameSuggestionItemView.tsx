/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NewuserNameSuggestionItemViewSlot = "content";

export interface NewuserNameSuggestionItemViewProps
{
    className?: string;
    slots?: Partial<Record<NewuserNameSuggestionItemViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewuserNameSuggestionItemViewSlot, boolean>>;
    captions?: Partial<Record<NewuserNameSuggestionItemViewSlot, string>>;
    itemListOrder?: Partial<Record<NewuserNameSuggestionItemViewSlot, NewuserNameSuggestionItemViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "newuser_name_suggestion_item",
    "width": 22,
    "height": 16,
    "nodes": [
        {
            "id": "0",
            "type": "text",
            "attributes": {
                "x": "4",
                "y": "4",
                "width": "22",
                "height": "16",
                "params": "17",
                "style": "0",
                "name": "content",
                "caption": "fef",
                "background": "true",
                "width_min": "2",
                "width_max": "120"
            },
            "variables": [
                {
                    "key": "auto_size",
                    "value": "left",
                    "type": "String"
                },
                {
                    "key": "text_color",
                    "value": "0x224657",
                    "type": "hex"
                },
                {
                    "key": "text_style",
                    "value": "il_regular",
                    "type": "String"
                },
                {
                    "key": "margin_left",
                    "value": "2",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "2",
                    "type": "int"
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewuserNameSuggestionItemView: FC<NewuserNameSuggestionItemViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-newuser-name-suggestion-item-view ${ className }` }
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
