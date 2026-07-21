/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type MinimizedMenuViewSlot = "icon" | "minimize";

export interface MinimizedMenuViewProps
{
    className?: string;
    slots?: Partial<Record<MinimizedMenuViewSlot, ReactNode>>;
    visibility?: Partial<Record<MinimizedMenuViewSlot, boolean>>;
    captions?: Partial<Record<MinimizedMenuViewSlot, string>>;
    itemListOrder?: Partial<Record<MinimizedMenuViewSlot, MinimizedMenuViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "minimized_menu",
    "width": 45,
    "height": 35,
    "nodes": [
        {
            "id": "0",
            "type": "bubble",
            "attributes": {
                "x": "0",
                "y": "1",
                "width": "45",
                "height": "35",
                "params": "1048865",
                "style": "0",
                "color": "0x06e6b67",
                "treshold": "0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "4",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "4",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "region",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "38",
                        "height": "30",
                        "params": "17",
                        "style": "0",
                        "name": "minimize",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "icon",
                            "attributes": {
                                "x": "14",
                                "y": "11",
                                "width": "15",
                                "height": "15",
                                "params": "16",
                                "style": "6",
                                "name": "icon"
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

export const MinimizedMenuView: FC<MinimizedMenuViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-minimized-menu-view ${ className }` }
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
