/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ColourGridWidgetViewSlot = "colourGrid";

export interface ColourGridWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<ColourGridWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<ColourGridWidgetViewSlot, boolean>>;
    captions?: Partial<Record<ColourGridWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<ColourGridWidgetViewSlot, ColourGridWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "colourGridWidget",
    "width": 115,
    "height": 100,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "115",
                "height": "100",
                "params": "2192",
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
                        "width": "115",
                        "height": "100",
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
                        "x": "2",
                        "y": "2",
                        "width": "111",
                        "height": "96",
                        "params": "2192",
                        "style": "3",
                        "name": "colourGrid"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "2",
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

export const ColourGridWidgetView: FC<ColourGridWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-colour-grid-widget-view ${ className }` }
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

