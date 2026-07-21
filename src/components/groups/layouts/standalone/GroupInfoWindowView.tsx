/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type GroupInfoWindowViewSlot = "group_cont" | "groups_info_window";

export interface GroupInfoWindowViewProps
{
    className?: string;
    slots?: Partial<Record<GroupInfoWindowViewSlot, ReactNode>>;
    visibility?: Partial<Record<GroupInfoWindowViewSlot, boolean>>;
    captions?: Partial<Record<GroupInfoWindowViewSlot, string>>;
    itemListOrder?: Partial<Record<GroupInfoWindowViewSlot, GroupInfoWindowViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "Group info window",
    "width": 363,
    "height": 232,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "363",
                "height": "268",
                "params": "32769",
                "style": "3",
                "name": "groups_info_window",
                "caption": "%24%7Bgroup.window.title%7D",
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
                    "value": "33",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "0",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "3",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "10",
                        "y": "10",
                        "width": "343",
                        "height": "214",
                        "params": "16",
                        "style": "0",
                        "name": "group_cont"
                    },
                    "variables": [],
                    "children": []
                }
            ]
        }
    ]
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const GroupInfoWindowView: FC<GroupInfoWindowViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-group-info-window-view ${ className }` }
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
