/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NewItemsCounterViewSlot = "count" | "unseen_item_container";

export interface NewItemsCounterViewProps
{
    className?: string;
    slots?: Partial<Record<NewItemsCounterViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewItemsCounterViewSlot, boolean>>;
    captions?: Partial<Record<NewItemsCounterViewSlot, string>>;
    itemListOrder?: Partial<Record<NewItemsCounterViewSlot, NewItemsCounterViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_items_counter",
    "width": 29,
    "height": 18,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "3",
                "y": "0",
                "width": "29",
                "height": "18",
                "params": "262160",
                "style": "7",
                "name": "unseen_item_container",
                "color": "0x0ee2924"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "text",
                    "attributes": {
                        "x": "4",
                        "y": "0",
                        "width": "21",
                        "height": "16",
                        "params": "4194320",
                        "style": "100",
                        "name": "count",
                        "caption": "999"
                    },
                    "variables": [
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
                        },
                        {
                            "key": "text_style",
                            "value": "il_regular_white",
                            "type": "String"
                        },
                        {
                            "key": "mouse_wheel_enabled",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "bold",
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

export const NewItemsCounterView: FC<NewItemsCounterViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-items-counter-view ${ className }` }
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
