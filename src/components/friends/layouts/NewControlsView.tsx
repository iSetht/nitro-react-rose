/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type NewControlsViewSlot = "#icon" | "btn_chat" | "btn_visit" | "button_profile" | "controls";

export interface NewControlsViewProps
{
    className?: string;
    slots?: Partial<Record<NewControlsViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewControlsViewSlot, boolean>>;
    captions?: Partial<Record<NewControlsViewSlot, string>>;
    itemListOrder?: Partial<Record<NewControlsViewSlot, NewControlsViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_controls",
    "width": 85,
    "height": 35,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "85",
                "height": "35",
                "params": "145",
                "style": "0",
                "name": "controls",
                "clipping": "false"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "region",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "25",
                        "height": "25",
                        "params": "1",
                        "style": "3",
                        "dynamic_style": "lifted_hover",
                        "name": "btn_chat",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "30",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "treshold": "0",
                                "tags": "%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewControlsView:0",
                                    "type": "String"
                                },
                                {
                                    "key": "stretched_x",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "stretched_y",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "etching_color",
                                    "value": "0x48000000",
                                    "type": "hex"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "region",
                    "attributes": {
                        "x": "58",
                        "y": "0",
                        "width": "25",
                        "height": "25",
                        "params": "1",
                        "style": "3",
                        "dynamic_style": "lifted_hover",
                        "name": "button_profile",
                        "caption": "%24%7Bfriendbar.request.profile%7D",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "30",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "treshold": "0",
                                "tags": "%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewControlsView:1",
                                    "type": "String"
                                },
                                {
                                    "key": "stretched_x",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "stretched_y",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "etching_color",
                                    "value": "0x48000000",
                                    "type": "hex"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.2",
                    "type": "region",
                    "attributes": {
                        "x": "29",
                        "y": "0",
                        "width": "25",
                        "height": "25",
                        "params": "1",
                        "style": "3",
                        "dynamic_style": "lifted_hover",
                        "name": "btn_visit",
                        "treshold": "0",
                        "tags": "%23icon"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "30",
                                "height": "30",
                                "params": "16",
                                "style": "3",
                                "treshold": "0"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewControlsView:2",
                                    "type": "String"
                                },
                                {
                                    "key": "stretched_x",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "stretched_y",
                                    "value": "false",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        }
                    ]
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:NewControlsView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAYAAACpF6WWAAAAh0lEQVR4Ad3PsQmAMBQGYUdxAidwBGvHcACncA07B3AetxAlhUeKkCccNv5wTRI+tBG7iElsXE8CtxjtBKyxfjnygA0WoAIL0Bjrpi31Gq1hgM+AKyiHCQQjh+agR9th/gRN/QIFDkH7pQQoUTBAJn4/xxTKvUcBeBOgrISCld4FKAOh0oL7G0g4Bqt8Qk8aAAAAAElFTkSuQmCC",
        "clove-export:NewControlsView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAMAAACeyVWkAAAAJFBMVEX///8AAAAAtKT///84d5o7z71Ci7IAnY8AdGneRTcAAADp6eFD55KoAAAAAnRSTlMAAHaTzTgAAACHSURBVHjaZY/RDsQgCATpWoTu/f//Hts0J17HJ8aJRDO+OYzn/OekcZ471zWXpVj2ISIy+GAcn4KZ7tIaxrLVuedmJYGkg92CcC+Xm60067C10gQcYHtXVMtUubcJIPdWywWcy1LrAZR1LguNqUt0q0qS3ZIRACLIvb3/1toxiF+Le7aDb+wLALYNLsQtYbMAAAAASUVORK5CYII=",
        "clove-export:NewControlsView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAYAAACpF6WWAAAAsUlEQVR4Aa3SMQ5BURBAUbZhGcQOtFRsRqGwDIXKMqxCr7MDCxgZyS3eSCaX+MltvpmTF+9Pmidc/onVYhb77fLd+bAZ4n3OABuQpTYLgzLcVuY8auda8EeUPrHHdZoxoKt7A5p/PD/mLZtAc7eivAT3lb2K0nAKeWp2C1pA0ONtXWCHRlei9+cJ2KO7yzyXmwos0VwSATvUxA07tEmA4vaJAQF+/UkJ0KMkQIeKJPrPXtqypx4Uaf0FAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("NewControlsView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewControlsView: FC<NewControlsViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-controls-view ${ className }` }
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
