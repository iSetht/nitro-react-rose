/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type NewuserChangeNameViewSlot = "avatar_name_change_frame" | "cancel_selection_button" | "check_name_button" | "hc_background_information" | "hc_icon_image" | "hc_only_text" | "info_text" | "input" | "input_border" | "pen_image" | "select_name_button" | "static_info_text" | "suggestions";

export interface NewuserChangeNameViewProps
{
    className?: string;
    slots?: Partial<Record<NewuserChangeNameViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewuserChangeNameViewSlot, boolean>>;
    captions?: Partial<Record<NewuserChangeNameViewSlot, string>>;
    itemListOrder?: Partial<Record<NewuserChangeNameViewSlot, NewuserChangeNameViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "newuser_change_name",
    "width": 350,
    "height": 270,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "350",
                "height": "270",
                "params": "1",
                "style": "3",
                "name": "avatar_name_change_frame",
                "color": "0xff418db0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "345",
                        "height": "225",
                        "params": "16",
                        "style": "101"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "text",
                            "attributes": {
                                "x": "30",
                                "y": "9",
                                "width": "284",
                                "height": "29",
                                "params": "786640",
                                "style": "0",
                                "name": "static_info_text",
                                "caption": "%24%7Btutorial.name_change.title.main%7D"
                            },
                            "variables": [
                                {
                                    "key": "text_color",
                                    "value": "0x7b96",
                                    "type": "hex"
                                },
                                {
                                    "key": "text_style",
                                    "value": "u_headline_big",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "word_wrap",
                                    "value": "true",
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
                            "id": "0.0.1",
                            "type": "border",
                            "attributes": {
                                "x": "20",
                                "y": "40",
                                "width": "300",
                                "height": "25",
                                "params": "16",
                                "style": "105",
                                "name": "input_border"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "input",
                                    "attributes": {
                                        "x": "7",
                                        "y": "4",
                                        "width": "270",
                                        "height": "17",
                                        "params": "1",
                                        "style": "3",
                                        "name": "input",
                                        "background": "true"
                                    },
                                    "variables": [
                                        {
                                            "key": "always_show_selection",
                                            "value": "true",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "max_chars",
                                            "value": "15",
                                            "type": "int"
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
                                    "id": "0.0.1.1",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "278",
                                        "y": "2",
                                        "width": "20",
                                        "height": "20",
                                        "params": "16",
                                        "style": "3",
                                        "name": "pen_image"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewuserChangeNameView:0",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.0.2",
                            "type": "button",
                            "attributes": {
                                "x": "15",
                                "y": "190",
                                "width": "108",
                                "height": "25",
                                "params": "131089",
                                "style": "0",
                                "name": "check_name_button",
                                "caption": "%24%7Btutorial.name_change.check%7D",
                                "color": "0x0bbbbbb",
                                "width_max": "108"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.3",
                            "type": "text",
                            "attributes": {
                                "x": "30",
                                "y": "155",
                                "width": "280",
                                "height": "4",
                                "params": "16",
                                "style": "0",
                                "name": "info_text"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "null",
                                    "type": "String"
                                },
                                {
                                    "key": "text_style",
                                    "value": "il_regular",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "word_wrap",
                                    "value": "true",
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
                            "id": "0.0.4",
                            "type": "container",
                            "attributes": {
                                "x": "10",
                                "y": "150",
                                "width": "280",
                                "height": "31",
                                "params": "131089",
                                "style": "0",
                                "name": "suggestions"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.5",
                            "type": "button",
                            "attributes": {
                                "x": "165",
                                "y": "190",
                                "width": "149",
                                "height": "25",
                                "params": "131089",
                                "style": "2",
                                "name": "select_name_button",
                                "caption": "%24%7Btutorial.name_change.pick%7D",
                                "color": "0x0bbbbbb"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.6",
                            "type": "button",
                            "attributes": {
                                "x": "3000",
                                "y": "1",
                                "width": "119",
                                "height": "43",
                                "params": "393233",
                                "style": "101",
                                "name": "cancel_selection_button",
                                "caption": "%24%7Bgeneric.cancel%7D",
                                "color": "0x0bbbbbb"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.7",
                            "type": "border",
                            "attributes": {
                                "x": "10",
                                "y": "70",
                                "width": "320",
                                "height": "75",
                                "params": "16",
                                "style": "3",
                                "name": "hc_background_information",
                                "color": "0x0c2c0b6"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.7.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "5",
                                        "y": "8",
                                        "width": "60",
                                        "height": "60",
                                        "params": "16",
                                        "style": "3",
                                        "name": "hc_icon_image"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewuserChangeNameView:1",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.0.7.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "80",
                                        "y": "8",
                                        "width": "230",
                                        "height": "60",
                                        "params": "16",
                                        "style": "3",
                                        "name": "hc_only_text",
                                        "caption": "Lorem%20ipsum%20dolor%20sit%20amet%2C%20consectetur%20adipiscing%20elit.%20Duis%20non%20cursus%20lorem.%20Donec%20risus%20erat%2C%20lacinia%20id%20commodo%20ac%2C%20consectetur%20eget%20tellus.%20"
                                    },
                                    "variables": [
                                        {
                                            "key": "mouse_wheel_enabled",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "multiline",
                                            "value": "true",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "word_wrap",
                                            "value": "true",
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
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:NewuserChangeNameView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAASCAMAAACKJ8VmAAAAVFBMVEX///8AAAAAAAAAAAC7jQD/60bRpQC8jgC8jQDYaGP/jYbSpgDQowD/6kaObAL/6kX+6kXZaWTqznwmw+3RowAlwuzZaWONawImwu3pznvqznvpzXtXEhbhAAAAA3RSTlMAMwAOHaHuAAAAhElEQVR4XlXMVxIDMQhEQUkDihuD8/3vaWFsXPs+u2DcPwDuFGqtJ8IFtRS4YMDYUa4FP8HMDXesJlg4Dg07VngFnuMQJ+rkP4JxaR0ypQ4i4DEecUqJBIIAC1DOAi70F9m45aQgAhnNiRREXpANHVV5PEF2oV/bBgUTSUHFeS18MwnWGyl+BMdL0eMzAAAAAElFTkSuQmCC",
        "clove-export:NewuserChangeNameView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACEAAAAhBAMAAAClyt9cAAAAJ1BMVEUAAAD/6gD/zAD////SRxaZMwD/rzhLGiqFCwv/mQDTEhKcCQkAAACo1HoBAAAAAXRSTlMAQObYZgAAAT1JREFUeF5lkb9qwzAQxgVevSgaQsCLQkII3GBXQxctgfQBDNUDtH2I2CRTJ0M7ZYkD2dPHsCIwNeiheuJckz8fGs4/zH1337FesWdXivHZzIeil21iO5lwj0VPXGOXm3EpG9eTWCTLzXl8LkEk1DKWcPg5jOvzSUIwwJYStlVRFF87CTZr2MXf6LNhneP8OePC8SB9bJhuM7H44E9thkCAT1nUzvPF+8uonRtjclBo1s6IzNbrdQ7smqz4bCAyEPyU4p/wERH0ImLMKxGchwi2JFI6RWTFR3f/5PK+D7mT1y3BeW6JMTTz4xZxy8XiDXfntDtjncV8sLZDPg8ZUs6/VZCnnLXXEqCq6/obJOiQocJ77X1R7C4nkUSKoSLnuqn3l6Vzbri77vbTo0+Hu+s00mijsOhJhE8pFQrUH+7EqMHihiT1AAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("NewuserChangeNameView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewuserChangeNameView: FC<NewuserChangeNameViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-newuser-change-name-view ${ className }` }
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
