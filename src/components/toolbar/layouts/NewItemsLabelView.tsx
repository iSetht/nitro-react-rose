/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type NewItemsLabelViewSlot = "new_textfield";

export interface NewItemsLabelViewProps
{
    className?: string;
    slots?: Partial<Record<NewItemsLabelViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewItemsLabelViewSlot, boolean>>;
    captions?: Partial<Record<NewItemsLabelViewSlot, string>>;
    itemListOrder?: Partial<Record<NewItemsLabelViewSlot, NewItemsLabelViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_items_label",
    "width": 27,
    "height": 20,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "1",
                "y": "1",
                "width": "27",
                "height": "20",
                "params": "16",
                "style": "7",
                "color": "0x0ee2924"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "text",
                    "attributes": {
                        "x": "1",
                        "y": "2",
                        "width": "22",
                        "height": "15",
                        "params": "4194320",
                        "style": "7",
                        "name": "new_textfield",
                        "caption": "new"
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
                        }
                    ],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewItemsLabelView: FC<NewItemsLabelViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-items-label-view ${ className }` }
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
