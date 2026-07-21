/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type MemenuClothesViewSlot = "clothes_frame" | "maincontent";

export interface MemenuClothesViewProps
{
    className?: string;
    slots?: Partial<Record<MemenuClothesViewSlot, ReactNode>>;
    visibility?: Partial<Record<MemenuClothesViewSlot, boolean>>;
    captions?: Partial<Record<MemenuClothesViewSlot, string>>;
    itemListOrder?: Partial<Record<MemenuClothesViewSlot, MemenuClothesViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "memenu_clothes",
    "width": 210,
    "height": 155,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "210",
                "height": "155",
                "params": "163873",
                "style": "3",
                "name": "clothes_frame",
                "caption": "%24%7Bavatareditor.title%7D",
                "color": "0xff418db0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "0",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "33",
                        "width": "210",
                        "height": "120",
                        "params": "12716176",
                        "style": "3",
                        "name": "maincontent"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const MemenuClothesView: FC<MemenuClothesViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-memenu-clothes-view ${ className }` }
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
