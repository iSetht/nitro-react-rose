/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type StyleselectorMenuNewViewSlot = "divider" | "font_size_list" | "font_size_title" | "itemgrid";

export interface StyleselectorMenuNewViewProps
{
    className?: string;
    slots?: Partial<Record<StyleselectorMenuNewViewSlot, ReactNode>>;
    visibility?: Partial<Record<StyleselectorMenuNewViewSlot, boolean>>;
    captions?: Partial<Record<StyleselectorMenuNewViewSlot, string>>;
    itemListOrder?: Partial<Record<StyleselectorMenuNewViewSlot, StyleselectorMenuNewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "styleselector_menu_new",
    "width": 67,
    "height": 70,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "67",
                "height": "70",
                "params": "16",
                "style": "2",
                "color": "0x024231e",
                "blend": "0.8"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemgrid_vertical",
                    "attributes": {
                        "x": "6",
                        "y": "5",
                        "width": "55",
                        "height": "33",
                        "params": "12582928",
                        "style": "0",
                        "name": "itemgrid"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "1",
                            "type": "int"
                        },
                        {
                            "key": "scale_to_fit_items",
                            "value": "true",
                            "type": "Boolean"
                        },
                        {
                            "key": "resize_on_item_update",
                            "value": "true",
                            "type": "Boolean"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "background",
                    "attributes": {
                        "x": "6",
                        "y": "48",
                        "width": "55",
                        "height": "1",
                        "params": "1104",
                        "style": "1",
                        "name": "divider",
                        "color": "0xffffc7c7c7",
                        "visible": "false",
                        "background": "true",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.2",
                    "type": "border",
                    "attributes": {
                        "x": "6",
                        "y": "44",
                        "width": "56",
                        "height": "26",
                        "params": "1168",
                        "style": "2",
                        "color": "0x00",
                        "blend": "0.3"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.3",
                    "type": "text",
                    "attributes": {
                        "x": "15",
                        "y": "49",
                        "width": "51",
                        "height": "16",
                        "params": "1040",
                        "style": "0",
                        "name": "font_size_title",
                        "caption": "%24%7Bwidgets.chatinput.text_size%7D",
                        "treshold": "0"
                    },
                    "variables": [
                        {
                            "key": "antialias_type",
                            "value": "advanced",
                            "type": "String"
                        },
                        {
                            "key": "auto_size",
                            "value": "left",
                            "type": "String"
                        },
                        {
                            "key": "font_face",
                            "value": "Ubuntu",
                            "type": "String"
                        },
                        {
                            "key": "font_size",
                            "value": "11",
                            "type": "uint"
                        },
                        {
                            "key": "text_color",
                            "value": "0x999999",
                            "type": "hex"
                        },
                        {
                            "key": "mouse_wheel_enabled",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "sharpness",
                            "value": "0",
                            "type": "Number"
                        },
                        {
                            "key": "thickness",
                            "value": "0",
                            "type": "Number"
                        },
                        {
                            "key": "bold",
                            "value": "true",
                            "type": "Boolean"
                        },
                        {
                            "key": "kerning",
                            "value": "false",
                            "type": "Boolean"
                        },
                        {
                            "key": "spacing",
                            "value": "0",
                            "type": "Number"
                        },
                        {
                            "key": "leading",
                            "value": "0",
                            "type": "Number"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.4",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "-49",
                        "y": "48",
                        "width": "85",
                        "height": "18",
                        "params": "787536",
                        "style": "0",
                        "name": "font_size_list"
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
                        },
                        {
                            "key": "resize_on_item_update",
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

export const StyleselectorMenuNewView: FC<StyleselectorMenuNewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-styleselector-menu-new-view ${ className }` }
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
