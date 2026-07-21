/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type UserviewTestViewSlot = "avatar_image" | "avatar_image_profile_link" | "badge" | "button_list" | "close" | "CMD_BUTTON" | "CMD_BUTTON_REGION" | "description_container" | "description_text" | "grey_bg" | "handitem_spacer" | "handitem_text" | "home_icon" | "ignore" | "images_spacer" | "info_border" | "infostand_element_list" | "move" | "name_text" | "owner_text" | "pick" | "rotate" | "unignore" | "whisper";

export interface UserviewTestViewProps
{
    className?: string;
    slots?: Partial<Record<UserviewTestViewSlot, ReactNode>>;
    visibility?: Partial<Record<UserviewTestViewSlot, boolean>>;
    captions?: Partial<Record<UserviewTestViewSlot, string>>;
    itemListOrder?: Partial<Record<UserviewTestViewSlot, UserviewTestViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "userview_test",
    "width": 1036,
    "height": 400,
    "nodes": [
        {
            "id": "0",
            "type": "itemlist_vertical",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "1036",
                "height": "400",
                "params": "16",
                "style": "0"
            },
            "variables": [
                {
                    "key": "spacing",
                    "value": "10",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "190",
                        "height": "350",
                        "params": "17",
                        "style": "1",
                        "name": "info_border"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "8",
                                "y": "11",
                                "width": "16",
                                "height": "15",
                                "params": "17",
                                "style": "0",
                                "name": "home_icon",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "closebutton",
                            "attributes": {
                                "x": "168",
                                "y": "6",
                                "width": "18",
                                "height": "16",
                                "params": "17",
                                "style": "1",
                                "background": "true",
                                "treshold": "0",
                                "tags": "close"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "10",
                                "y": "10",
                                "width": "170",
                                "height": "330",
                                "params": "16",
                                "style": "0",
                                "name": "infostand_element_list",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "3",
                                    "type": "int"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.2.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "4",
                                        "height": "4",
                                        "params": "146",
                                        "style": "0",
                                        "name": "name_text",
                                        "color": "0x03d3d3d",
                                        "background": "true"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "font_face",
                                            "value": "Volter Bold",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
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
                                    "id": "0.0.2.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "7",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "images_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.2.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "-16",
                                        "y": "11",
                                        "width": "193",
                                        "height": "132",
                                        "params": "16",
                                        "style": "0",
                                        "name": "description_container",
                                        "color": "0x06d6d6d",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.2.0",
                                            "type": "border",
                                            "attributes": {
                                                "x": "16",
                                                "y": "0",
                                                "width": "67",
                                                "height": "130",
                                                "params": "16",
                                                "style": "0",
                                                "name": "grey_bg",
                                                "color": "0x0666666"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.2.2.1",
                                            "type": "region",
                                            "attributes": {
                                                "x": "17",
                                                "y": "2",
                                                "width": "66",
                                                "height": "127",
                                                "params": "17",
                                                "style": "0",
                                                "name": "avatar_image_profile_link",
                                                "treshold": "0"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.2.2.1.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "66",
                                                        "height": "127",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:UserviewTestView:0",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "pivot_point",
                                                            "value": "center",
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
                                                },
                                                {
                                                    "id": "0.0.2.2.1.1",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "16",
                                                        "y": "21",
                                                        "width": "34",
                                                        "height": "84",
                                                        "params": "3282",
                                                        "style": "0",
                                                        "name": "avatar_image"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "avatar_image",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "avatar_image:cropped",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "avatar_image:direction",
                                                            "value": "southwest",
                                                            "type": "String"
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.2.2",
                                            "type": "widget",
                                            "attributes": {
                                                "x": "116",
                                                "y": "21",
                                                "width": "42",
                                                "height": "42",
                                                "params": "17",
                                                "style": "0",
                                                "name": "badge"
                                            },
                                            "variables": [
                                                {
                                                    "key": "widget_type",
                                                    "value": "badge_image",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:badge_id",
                                                    "value": "BOT",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:pivot_point",
                                                    "value": "center",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "badge_image:stretched_x",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                },
                                                {
                                                    "key": "badge_image:stretched_y",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "146",
                                        "width": "170",
                                        "height": "1",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_spacer",
                                        "color": "0xffff333333",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.2.4",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "150",
                                        "width": "170",
                                        "height": "17",
                                        "params": "16",
                                        "style": "0",
                                        "name": "handitem_text",
                                        "caption": "%24%7Binfostand.text.handitem%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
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
                                            "key": "word_wrap",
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
                                    "id": "0.0.2.5",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "170",
                                        "width": "170",
                                        "height": "31",
                                        "params": "16",
                                        "style": "0",
                                        "name": "description_text"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
                                            "type": "hex"
                                        },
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
                                            "key": "word_wrap",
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
                                    "id": "0.0.2.6",
                                    "type": "text",
                                    "attributes": {
                                        "x": "0",
                                        "y": "204",
                                        "width": "126",
                                        "height": "13",
                                        "params": "16",
                                        "style": "0",
                                        "name": "owner_text",
                                        "caption": "%24%7Binfostand.text.botowner%7D"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
                                        },
                                        {
                                            "key": "text_color",
                                            "value": "0xffffff",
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
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "360",
                        "width": "1800",
                        "height": "25",
                        "params": "16",
                        "style": "0",
                        "name": "button_list"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "region",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "100",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "whisper",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "145",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "whisper",
                                        "caption": "%24%7Binfostand.button.whisper%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.1",
                            "type": "region",
                            "attributes": {
                                "x": "110",
                                "y": "0",
                                "width": "100",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "ignore",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.1.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "137",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "ignore",
                                        "caption": "%24%7Binfostand.button.ignore%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.2",
                            "type": "region",
                            "attributes": {
                                "x": "220",
                                "y": "0",
                                "width": "100",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "unignore",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.2.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "149",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "unignore",
                                        "caption": "%24%7Binfostand.button.unignore%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.3",
                            "type": "region",
                            "attributes": {
                                "x": "330",
                                "y": "0",
                                "width": "132",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "move",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.3.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "132",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "move",
                                        "caption": "%24%7Binfostand.button.move%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.4",
                            "type": "region",
                            "attributes": {
                                "x": "472",
                                "y": "0",
                                "width": "139",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "rotate",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.4.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "139",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "rotate",
                                        "caption": "%24%7Binfostand.button.rotate%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.5",
                            "type": "region",
                            "attributes": {
                                "x": "621",
                                "y": "0",
                                "width": "137",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "pick",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.5.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "137",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "pick",
                                        "caption": "%24%7Binfostand.button.pickup%7D",
                                        "tags": "CMD_BUTTON",
                                        "height_min": "22"
                                    },
                                    "variables": [],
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
        "clove-export:UserviewTestView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEMAAACCAQMAAAAnsOchAAAABlBMVEX///92dnbFvc3lAAAAAXRSTlMAQObYZgAAAd1JREFUeF6V07Gq2zAUBuAjBNFS7Lng9r6CoYtLC3kVh0JmdxMU7pUx3CyFrnkcGUMn0Wc4odCsHjOIpDo+ktwb6HA9ffDz/ygHAq//pIUZtNYACsUFvPcAm1YcwTm3ak3/bQgDAHVd/0/vpY3aKoz6cG1X3ac2NQDTCnRZTVaVVWSpLGmShAXQQTzoWU+3m2NtgzSJPu+TtEuCVZRKS5uXIIVB0gRtwpxVEIUFxLSroONG0wDyRtUJyyrwm+FLlvYGfN0H8wuWleNb45J6n9LhAkvDlwriCBRRCirQlKrBNOCpUY62A0cr3mKb1LUxtU0bG6ZqIQ1mqSB+vZxJCumHk+hX3o6gs3xOHTdgJgnDZ8vSWfVLaWVmli/HC8u9CctZd6lNDcCGV+jcSU0RakiqFD2fVMjw1JqkRJI0KRU2NqTFuKKwI3X0D2joDEiqFIKwlJbXlgesuu5wG4/2e35kldP2Dx/w3cBS+HGglGa+9viZz30y3Hw4jUE66NPUB/mgbnmqC8IiSthKcCpMQ9JBw0yCoAMmPbfiYECTvow/LHhKz6fvvDL83EX1z7uY9odTbPTDGFf6vn8hneVZ/KqsnN437vfkNE12SdX5fMalsdnv90+0smpN18brv79/bTMbW6AkxQAAAABJRU5ErkJggg=="
    },
    "skins": {}
};

setSkinRegistryExtension("UserviewTestView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const UserviewTestView: FC<UserviewTestViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-userview-test-view ${ className }` }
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
