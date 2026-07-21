/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type PriceDisplayWidgetViewSlot = "price_box_new";

export interface PriceDisplayWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<PriceDisplayWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<PriceDisplayWidgetViewSlot, boolean>>;
    captions?: Partial<Record<PriceDisplayWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<PriceDisplayWidgetViewSlot, PriceDisplayWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "priceDisplayWidget",
    "width": 20,
    "height": 29,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "12",
                "y": "9",
                "width": "20",
                "height": "29",
                "params": "409600",
                "style": "6",
                "width_min": "20",
                "height_min": "28"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "15",
                        "height": "29",
                        "params": "147472",
                        "style": "3"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "4",
                                "width": "3",
                                "height": "10",
                                "params": "16",
                                "style": "0",
                                "width_min": "3"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "container",
                            "attributes": {
                                "x": "3",
                                "y": "4",
                                "width": "9",
                                "height": "26",
                                "params": "147472",
                                "style": "0",
                                "name": "price_box_new"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "container",
                            "attributes": {
                                "x": "12",
                                "y": "4",
                                "width": "3",
                                "height": "10",
                                "params": "16",
                                "style": "0",
                                "width_min": "3"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const PriceDisplayWidgetView: FC<PriceDisplayWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-price-display-widget-view ${ className }` }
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

