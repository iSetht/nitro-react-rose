/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type BottomBackgroundBorderViewSlot = never;

export interface BottomBackgroundBorderViewProps
{
    className?: string;
    slots?: Partial<Record<BottomBackgroundBorderViewSlot, ReactNode>>;
    visibility?: Partial<Record<BottomBackgroundBorderViewSlot, boolean>>;
    captions?: Partial<Record<BottomBackgroundBorderViewSlot, string>>;
    itemListOrder?: Partial<Record<BottomBackgroundBorderViewSlot, BottomBackgroundBorderViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "bottom_background_border",
    "width": 293,
    "height": 54,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "293",
                "height": "54",
                "params": "0",
                "style": "9",
                "color": "0x0686661"
            },
            "variables": [],
            "children": []
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const BottomBackgroundBorderView: FC<BottomBackgroundBorderViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-bottom-background-border-view ${ className }` }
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
