/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ItemGridWidgetViewSlot = "itemGrid";

export interface ItemGridWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<ItemGridWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<ItemGridWidgetViewSlot, boolean>>;
    captions?: Partial<Record<ItemGridWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<ItemGridWidgetViewSlot, ItemGridWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "itemGridWidget",
    "width": 360,
    "height": 200,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "360",
                "height": "200",
                "params": "2064",
                "style": "3"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "200",
                        "params": "2192",
                        "style": "6",
                        "blend": "0.5"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "scrollable_itemgrid_vertical",
                    "attributes": {
                        "x": "4",
                        "y": "4",
                        "width": "352",
                        "height": "192",
                        "params": "2192",
                        "style": "3",
                        "name": "itemGrid"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "3",
                            "type": "int"
                        },
                        {
                            "key": "scale_to_fit_items",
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

export const ItemGridWidgetView: FC<ItemGridWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-item-grid-widget-view ${ className }` }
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

