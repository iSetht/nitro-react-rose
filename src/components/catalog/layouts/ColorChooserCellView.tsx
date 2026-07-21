/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type ColorChooserCellViewSlot = "BG_BORDER" | "border" | "chosen" | "color" | "color_chooser_cell" | "COLOR_CHOSEN" | "COLOR_IMAGE";

export interface ColorChooserCellViewProps
{
    className?: string;
    slots?: Partial<Record<ColorChooserCellViewSlot, ReactNode>>;
    visibility?: Partial<Record<ColorChooserCellViewSlot, boolean>>;
    captions?: Partial<Record<ColorChooserCellViewSlot, string>>;
    itemListOrder?: Partial<Record<ColorChooserCellViewSlot, ColorChooserCellViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "color_chooser_cell",
    "width": 20,
    "height": 20,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "40",
                "height": "32",
                "params": "17",
                "style": "1",
                "name": "color_chooser_cell"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "40",
                        "height": "32",
                        "params": "2192",
                        "style": "0",
                        "name": "border",
                        "tags": "BG_BORDER"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "40",
                        "height": "32",
                        "params": "2192",
                        "style": "0",
                        "name": "color",
                        "tags": "COLOR_IMAGE"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "40",
                        "height": "32",
                        "params": "2192",
                        "style": "0",
                        "name": "chosen",
                        "tags": "COLOR_CHOSEN"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ColorChooserCellView: FC<ColorChooserCellViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-color-chooser-cell-view ${ className }` }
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

