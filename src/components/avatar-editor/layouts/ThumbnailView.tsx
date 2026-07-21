/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type ThumbnailViewSlot = "bitmap" | "BITMAP" | "button" | "BUTTON" | "outfit_gradient";

export interface ThumbnailViewProps
{
    className?: string;
    slots?: Partial<Record<ThumbnailViewSlot, ReactNode>>;
    visibility?: Partial<Record<ThumbnailViewSlot, boolean>>;
    captions?: Partial<Record<ThumbnailViewSlot, string>>;
    itemListOrder?: Partial<Record<ThumbnailViewSlot, ThumbnailViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "thumbnail",
    "width": 35,
    "height": 60,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "35",
                "height": "60",
                "params": "17",
                "style": "3"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "button",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "35",
                        "height": "60",
                        "params": "1073872913",
                        "style": "3",
                        "name": "button",
                        "tags": "BUTTON"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "static_bitmap",
                    "attributes": {
                        "x": "1",
                        "y": "1",
                        "width": "33",
                        "height": "58",
                        "params": "133264",
                        "style": "3",
                        "name": "outfit_gradient",
                        "visible": "false"
                    },
                    "variables": [
                        {
                            "key": "asset_uri",
                            "value": "clove-export:ThumbnailView:0",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "35",
                        "height": "60",
                        "params": "16",
                        "style": "0",
                        "name": "bitmap",
                        "tags": "BITMAP"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:ThumbnailView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAB6CAYAAACGEMJ8AAAAhElEQVR4Ae2YgQbAMAxEl+n/f/HaLCgoOBbO2ZUoPO+WlskWWesC1r33PnBUEaLJ4Nj72Xmgx5PsAz+NKLj6jTxwCoDPV2NWBW4UAyc1ugF0tKMDNfaAcPTyXTta/GWPG7PfqD58LAXj70fXqEqkmSR23RI9Je6a/xVHANk/C/jPaNDgCyFmarFd4NLiAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("ThumbnailView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ThumbnailView: FC<ThumbnailViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-thumbnail-view ${ className }` }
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
