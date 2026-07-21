/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type NewBarViewSlot = "#bg" | "#icon" | "arrow,left" | "arrow,right" | "border" | "button_left_page" | "button_right_page" | "collapse_left" | "collapse_right" | "friendtools" | "icon" | "icon_1" | "icon_2" | "icon_all_friends" | "ICON_BMP,#icon" | "icon_find_friends" | "icon_messenger" | "icons_toolbar_collapse_left" | "icons_toolbar_collapse_right" | "line" | "list";

export interface NewBarViewProps
{
    className?: string;
    slots?: Partial<Record<NewBarViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewBarViewSlot, boolean>>;
    captions?: Partial<Record<NewBarViewSlot, string>>;
    itemListOrder?: Partial<Record<NewBarViewSlot, NewBarViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_bar",
    "width": 300,
    "height": 48,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "300",
                "height": "48",
                "params": "1",
                "style": "0",
                "dynamic_style": "",
                "name": "border",
                "color": "0x055534e",
                "clipping": "false",
                "treshold": "0"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "1",
                        "y": "2",
                        "width": "150",
                        "height": "46",
                        "params": "16",
                        "style": "100",
                        "dynamic_style": "",
                        "name": "friendtools"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "15",
                                "y": "3",
                                "width": "1",
                                "height": "40",
                                "params": "16",
                                "style": "2",
                                "dynamic_style": "",
                                "name": "line",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewBarView:0",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.0.1",
                            "type": "region",
                            "attributes": {
                                "x": "135",
                                "y": "0",
                                "width": "15",
                                "height": "46",
                                "params": "17",
                                "style": "0",
                                "dynamic_style": "",
                                "name": "collapse_left",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "0",
                                        "y": "1",
                                        "width": "20",
                                        "height": "43",
                                        "params": "16",
                                        "style": "2",
                                        "dynamic_style": "",
                                        "color": "0x03b3933"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.1.1",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "13",
                                        "height": "45",
                                        "params": "208",
                                        "style": "0",
                                        "dynamic_style": "",
                                        "name": "icons_toolbar_collapse_left",
                                        "treshold": "0",
                                        "tags": "ICON_BMP%2C%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:1",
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
                                }
                            ]
                        },
                        {
                            "id": "0.0.2",
                            "type": "region",
                            "attributes": {
                                "x": "18",
                                "y": "5",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "3",
                                "dynamic_style": "lifted_hover",
                                "name": "icon_all_friends",
                                "treshold": "0"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${friend.bar.friends.title)",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.2.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "32",
                                        "height": "33",
                                        "params": "16",
                                        "style": "3",
                                        "dynamic_style": "",
                                        "tags": "%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:2",
                                            "type": "String"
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
                            "id": "0.0.3",
                            "type": "region",
                            "attributes": {
                                "x": "64",
                                "y": "5",
                                "width": "45",
                                "height": "41",
                                "params": "1",
                                "style": "3",
                                "dynamic_style": "lifted_hover",
                                "name": "icon_find_friends",
                                "treshold": "0"
                            },
                            "variables": [
                                {
                                    "key": "tool_tip_caption",
                                    "value": "${friend.bar.search.title}",
                                    "type": "String"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.3.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "29",
                                        "height": "33",
                                        "params": "16",
                                        "style": "3",
                                        "dynamic_style": "",
                                        "tags": "%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:3",
                                            "type": "String"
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
                            "id": "0.0.4",
                            "type": "region",
                            "attributes": {
                                "x": "103",
                                "y": "5",
                                "width": "31",
                                "height": "41",
                                "params": "1",
                                "style": "3",
                                "dynamic_style": "lifted_hover",
                                "name": "icon_messenger",
                                "treshold": "0"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.4.0",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "26",
                                        "height": "32",
                                        "params": "16",
                                        "style": "3",
                                        "dynamic_style": "",
                                        "name": "icon",
                                        "tags": "%23icon"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:4",
                                            "type": "String"
                                        },
                                        {
                                            "key": "etching_color",
                                            "value": "0x48000000",
                                            "type": "hex"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.0.4.1",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "26",
                                        "height": "32",
                                        "params": "16",
                                        "style": "3",
                                        "dynamic_style": "",
                                        "name": "icon_1"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:5",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                },
                                {
                                    "id": "0.0.4.2",
                                    "type": "static_bitmap",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "26",
                                        "height": "32",
                                        "params": "16",
                                        "style": "3",
                                        "dynamic_style": "",
                                        "name": "icon_2"
                                    },
                                    "variables": [
                                        {
                                            "key": "asset_uri",
                                            "value": "clove-export:NewBarView:6",
                                            "type": "String"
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
                    "type": "region",
                    "attributes": {
                        "x": "145",
                        "y": "4",
                        "width": "28",
                        "height": "40",
                        "params": "1",
                        "style": "3",
                        "dynamic_style": "brightness_and_shadow_under",
                        "name": "button_left_page",
                        "treshold": "0",
                        "tags": "arrow%2Cleft"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "4",
                                "width": "29",
                                "height": "31",
                                "params": "16",
                                "style": "2",
                                "dynamic_style": "",
                                "color": "0x03b3933",
                                "tags": "%23bg"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewBarView:7",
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
                                    "key": "zoom_x",
                                    "value": "-1",
                                    "type": "Number"
                                },
                                {
                                    "key": "fit_size_to_contents",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.1.1",
                            "type": "icon",
                            "attributes": {
                                "x": "12",
                                "y": "15",
                                "width": "10",
                                "height": "10",
                                "params": "16",
                                "style": "4",
                                "dynamic_style": "",
                                "color": "0x09c9791",
                                "tags": "%23icon"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.2",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "173",
                        "y": "6",
                        "width": "75",
                        "height": "38",
                        "params": "147472",
                        "style": "0",
                        "dynamic_style": "",
                        "name": "list",
                        "color": "0xffffff00",
                        "clipping": "false"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "3",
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
                    "id": "0.3",
                    "type": "region",
                    "attributes": {
                        "x": "248",
                        "y": "4",
                        "width": "29",
                        "height": "40",
                        "params": "1",
                        "style": "3",
                        "dynamic_style": "brightness_and_shadow_under",
                        "name": "button_right_page",
                        "color": "0x03b3933",
                        "treshold": "0",
                        "tags": "arrow%2Cright"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "5",
                                "width": "29",
                                "height": "31",
                                "params": "16",
                                "style": "2",
                                "dynamic_style": "",
                                "color": "0x03b3933",
                                "tags": "%23bg"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewBarView:8",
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
                                    "key": "fit_size_to_contents",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.3.1",
                            "type": "icon",
                            "attributes": {
                                "x": "11",
                                "y": "15",
                                "width": "10",
                                "height": "10",
                                "params": "16",
                                "style": "5",
                                "dynamic_style": "",
                                "color": "0x09c9791",
                                "tags": "%23icon"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.4",
                    "type": "region",
                    "attributes": {
                        "x": "282",
                        "y": "2",
                        "width": "15",
                        "height": "46",
                        "params": "17",
                        "style": "0",
                        "dynamic_style": "",
                        "name": "collapse_right",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "border",
                            "attributes": {
                                "x": "0",
                                "y": "1",
                                "width": "20",
                                "height": "43",
                                "params": "16",
                                "style": "2",
                                "dynamic_style": "",
                                "color": "0x03b3933"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.4.1",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "1",
                                "y": "0",
                                "width": "13",
                                "height": "45",
                                "params": "208",
                                "style": "0",
                                "dynamic_style": "",
                                "name": "icons_toolbar_collapse_right",
                                "treshold": "0",
                                "tags": "ICON_BMP%2C%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewBarView:9",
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
                                },
                                {
                                    "key": "zoom_x",
                                    "value": "-1",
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
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:NewBarView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAoAQMAAAAFeAI0AAAAA1BMVEVFRELd7NhMAAAAFUlEQVR4Xq3AgQAAAACAoP2pl6iwAQBQAAEHjYKlAAAAAElFTkSuQmCC",
        "clove-export:NewBarView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAElBMVEWcl5H///8AAAC8trAAAACcl5Eob2b7AAAABHRSTlMAAAAAs5NmmgAAACxJREFUeF4NibENACAQhCgc4GMcwQ1+Bnst2H8VryCEQA2pI9tLFJrlYybyPk/8BRNoV5ftAAAAAElFTkSuQmCC",
        "clove-export:NewBarView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAhCAMAAACP+FljAAAAaVBMVEUAAAD///8AAABhOxs0Hw6JUyaTWy7mryb/xX+ZdBn/ypewazDdqCUAem91WRMAsaCeNgDMoXlTPF91SSW2bzKZdkzMnWbGlyF2WhPHlyFYNhydeBp9Wo+ZeVrGQwB2KAAAuKdhPBuJVCbhZHSrAAAAAnRSTlMAAHaTzTgAAAFPSURBVHhefdPnruJAEIRR7jfBMZDTzfv+D7nVLe8sCEPhwUh16DY/WL3dZVUC+P0ZIHSBlyCF9AIAMUZuF3rKp67TgFAE7IO/0OQuxdilpEdI/55CdZgFdDGo1VtIevs1QYj7GBQJLDFEXS7+lK17U/BlARMhduATyAqEyHrtYL0miCTaFge7bEG9C7sRg/WbTwfXXQHfFgew+WxpHWSyGVT7ChFo1d4Av/RVLBpE62Azg50DLLUCCCgUQFasnePgoLMpv+Lq4MjRD3iJBljICPkEaj9lxwzI/1cwr8AzmGCLJwscaj9MPoHhB1bwsfURYAIZmCZA/QwkLI2EBRqmYVBdgMiWvmoaHDZVj7UFWKj6qhJRdO8rlkBJAYOD7QNYnsANYBE0BTRLgDuAA2gFshPqO1ALwPsM3uERwPkyzn+28XLmAYzjaTypV3gegb+iFCG5TqsM5wAAAABJRU5ErkJggg==",
        "clove-export:NewBarView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAhCAMAAAAS9VDrAAAAsVBMVEX///8uKyUAAABbkJ5pmqbJkl58yN/Kkl5MeKN8yODJkV58x99MeKJqmqZ9yOB5SR9NeaOWdDd5SB6WdDihdEuhdUt5SB9cNxhMgI3Kkl9Jc52WczdtVChbNxdckJ4zUWxJc5xuVClcOBj///+hdEpKdJ1bj555VzkoP1dHcJdPPR1pmqVpmaV4VzguR2EuSGEoQFd5VzhMeaMpQFdbj50zUGwzUW1QPh49YIJuVSnBjFqajyEPAAAAAnRSTlMAAHaTzTgAAAGSSURBVHheddDVjuQwFATQdBkhTM0wjMu8//9hW3ZHGmk6W4rykKO6uXaWZYsFYhaLbC7Afly2S2AWx+t2OS75nmNcV6k7jtUlg9BWYztWlZ/RcV9RlPLMBWNftaNR3pCHS+X/jFdk039IipRJ2wreKzM8GBhEc9oFV9KT4otRawXPBxl0cOK7EFq7M6M3xhsof2uAMggBJnpk+MF7lj0GDwRaUbwWQElNTFUPXKyHo8qbGykLiFJExl+sPUcjDj5AJmVbnxVrxAN7gF+okrgqkLrAZqOQ8hOBWrzIQlJdUmvvNj5Wjxb6rHK1kghJ6/x0h5g8R8kCixG1m3RzsnXO1EC4ByTrmJaCrX+fcpvD5hbQgQMZF6YDgWBtbS27Wh/iJeqgBZGBB2sUomMBQoiDuAcxqcGn+ivbKLUAL5uZjMprxscnLuyIfX87waToyUwZDzi13vSRzACC8j74/Mi68gq4mtEfx29PwKCwa6gXjCPQAbuum9NfaJpmiz/ddk6fd822aXD1P+2ajtrMTn7Le/0HHI4azxf7/scAAAAASUVORK5CYII=",
        "clove-export:NewBarView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAgCAQAAACmoqCOAAAAjklEQVR4AbXUwQnEMBBD0el4ik0NW4fW5N+MEOgQPoQw8cMmB4+qqFiUkAG/N6BFHpAELID0nLYFVAIqAZWASkAQPQFk5IEJQoBP0QZCe7rRmwIhj9zyFi3l48UdEjI7tMg10oTjudaj1LzEowgKBPgOqUVzYmqQYO6SYu4RDz5ff4m5QdeLu9bkUW4u9AcsENPOfj7KrAAAAABJRU5ErkJggg==",
        "clove-export:NewBarView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAgCAMAAAA7dZg3AAAAGFBMVEX///8AAABWqf1WvP08kOYgTHoubrD///8KgmsMAAAAAXRSTlMAQObYZgAAAHlJREFUeNqlzkEKAzEMQ9FRHCf3v3EdkPFQYUro30TwFs5zFYAOxhhEhciICjano4EIHZAUSAqkb1hrFWEmHNl7rxcRKEU4T8AleYmQ+79EUQqLOvpxi9KRK1EQot8gCOWZO7KOADdSmhFwdlEY3A7kJhGj2pZbA+kD8ZgI5/PB5dQAAAAASUVORK5CYII=",
        "clove-export:NewBarView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAgCAMAAAA7dZg3AAAAGFBMVEX///8AAABWqf1WvP08kOYgTHoubrD///8KgmsMAAAAAXRSTlMAQObYZgAAAH5JREFUeNqVzkEKxDAMQ9EqjpP733i0UGOK8ND+lcqD1JcHQMtgjCF0YCF0iDkTDTA0IHIQORQ9Ya1VhHmAsvdeTyJIjoHCCJK3lEecMt+QxKlud6Kxjv49WFd0lE4SUPwMgdH9m28UHQEZIpkIjLuIBn4T7i0SstrB3QQj6wcdvAkFVkbE0AAAAABJRU5ErkJggg==",
        "clove-export:NewBarView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAfBAMAAADpdds3AAAAFVBMVEX///8AAAB3d3d3d3e5ubn///8AAAATljD8AAAAA3RSTlMAAAD6dsTeAAAASElEQVR4Xu3RoREAIQwF0V8CLVDDzaSCUAET9L8T138J4Ehisax7evG7CMBcg9E2lnWX3YzBeuTrlmyd6UcJ7lLwuORF+PtVTPTQhUfJ2ecWAAAAAElFTkSuQmCC",
        "clove-export:NewBarView:8": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAfBAMAAADpdds3AAAAFVBMVEX///8AAAB3d3d3d3e5ubn///8AAAATljD8AAAAA3RSTlMAAAD6dsTeAAAASElEQVR4Xu3RoREAIQwF0V8CLVDDzaSCUAET9L8T138J4Ehisax7evG7CMBcg9E2lnWX3YzBeuTrlmyd6UcJ7lLwuORF+PtVTPTQhUfJ2ecWAAAAAElFTkSuQmCC",
        "clove-export:NewBarView:9": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAElBMVEWcl5H///8AAAC8trAAAACcl5Eob2b7AAAABHRSTlMAAAAAs5NmmgAAACxJREFUeF4NibENACAQhCgc4GMcwQ1+Bnst2H8VryCEQA2pI9tLFJrlYybyPk/8BRNoV5ftAAAAAElFTkSuQmCC"
    },
    "skins": {}
};

setSkinRegistryExtension("NewBarView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewBarView: FC<NewBarViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-bar-view ${ className }` }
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
