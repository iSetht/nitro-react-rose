/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type ProgMenuViewViewSlot = "achievements" | "achievements_icon_color" | "achievements_icon_grey" | "buttons" | "dailytasks" | "dailytasks_icon_color" | "dailytasks_icon_grey" | "field_text" | "leaderboards" | "leaderboards_icon_color" | "leaderboards_icon_grey" | "quests" | "quests_icon_color" | "quests_icon_grey" | "spacer";

export interface ProgMenuViewViewProps
{
    className?: string;
    slots?: Partial<Record<ProgMenuViewViewSlot, ReactNode>>;
    visibility?: Partial<Record<ProgMenuViewViewSlot, boolean>>;
    captions?: Partial<Record<ProgMenuViewViewSlot, string>>;
    itemListOrder?: Partial<Record<ProgMenuViewViewSlot, ProgMenuViewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "prog_menu_view",
    "width": 294,
    "height": 53,
    "nodes": [
        {
            "id": "0",
            "type": "border",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "294",
                "height": "53",
                "params": "147457",
                "style": "6",
                "name": "buttons",
                "color": "0x03b3933"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "294",
                        "height": "53",
                        "params": "147472",
                        "style": "3"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "boxsizer",
                            "attributes": {
                                "x": "3",
                                "y": "3",
                                "width": "291",
                                "height": "50",
                                "params": "147472",
                                "style": "3"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "8",
                                    "type": "int"
                                },
                                {
                                    "key": "padding_horizontal",
                                    "value": "12",
                                    "type": "int"
                                },
                                {
                                    "key": "padding_vertical",
                                    "value": "2",
                                    "type": "int"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "region",
                                    "attributes": {
                                        "x": "12",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "dailytasks",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "dailytasks_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:0",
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
                                            "id": "0.0.0.0.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.progmenu.dailytasks%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xffffff",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_regular",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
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
                                            "id": "0.0.0.0.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "dailytasks_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:1",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "80",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "quests",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.1.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "quests_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:2",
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
                                            "id": "0.0.0.1.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.progmenu.quests%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xffffff",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_regular",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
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
                                            "id": "0.0.0.1.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "quests_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:3",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.2",
                                    "type": "region",
                                    "attributes": {
                                        "x": "148",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "achievements",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.2.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "achievements_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:4",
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
                                            "id": "0.0.0.2.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.progmenu.achievements%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xffffff",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_regular",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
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
                                            "id": "0.0.0.2.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "14",
                                                "y": "0",
                                                "width": "32",
                                                "height": "30",
                                                "params": "16",
                                                "style": "0",
                                                "name": "achievements_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:5",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.3",
                                    "type": "region",
                                    "attributes": {
                                        "x": "216",
                                        "y": "2",
                                        "width": "60",
                                        "height": "48",
                                        "params": "17",
                                        "style": "1",
                                        "name": "leaderboards",
                                        "color": "0xff3d3d3d",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.3.0",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "17",
                                                "y": "4",
                                                "width": "25",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "leaderboards_icon_color"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:6",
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
                                            "id": "0.0.0.3.1",
                                            "type": "text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "32",
                                                "width": "60",
                                                "height": "14",
                                                "params": "786640",
                                                "style": "0",
                                                "name": "field_text",
                                                "caption": "%24%7Bwidget.progmenu.leaderboards%7D",
                                                "width_max": "60"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "font_size",
                                                    "value": "9",
                                                    "type": "uint"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0xffffff",
                                                    "type": "hex"
                                                },
                                                {
                                                    "key": "text_style",
                                                    "value": "u_regular",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "mouse_wheel_enabled",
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
                                            "id": "0.0.0.3.2",
                                            "type": "static_bitmap",
                                            "attributes": {
                                                "x": "17",
                                                "y": "4",
                                                "width": "25",
                                                "height": "25",
                                                "params": "16",
                                                "style": "0",
                                                "name": "leaderboards_icon_grey"
                                            },
                                            "variables": [
                                                {
                                                    "key": "asset_uri",
                                                    "value": "clove-export:ProgMenuViewView:7",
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
                                                    "key": "greyscale",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "284",
                                        "y": "2",
                                        "width": "7",
                                        "height": "30",
                                        "params": "16",
                                        "style": "3",
                                        "name": "spacer"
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
        "clove-export:ProgMenuViewView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAA2UExURQAAAP/NAP/zx/+WALQlGvnBvvaIgvAxI6BnA7TG0kNnfOHg4JKjru3s7P///7HDz+jn5wAAAEQeifgAAAASdFJOU///////////////////////AOK/vxIAAAAJcEhZcwAADsMAAA7DAcdvqGQAAADPSURBVDhPjZNXEsIwDAWVgg2kgO9/WZ6KG7EYNh/Rkza2wxBKDAEpmC4kKWma5yk3uyACP0ELmgUNWaD1FkKkaaFgWFCDMI8xrtzDXbCgBoTA9b0KJXTCgkV1XkMrrHoXSmiEKGfL5NAKQ0x4PLd9fFXB4X/hsAZagoUqnNYwwWp3BSvBdYV+7gijLeoZWLFq247xIa0CjXBkiKxQ2ICwF+NrfprQLtGRhZcniMEC9nBQ4Y09PPCnZ+GXwQIbV/hHxdcjAowR/BL8ZblgnNIHSHgjT4YFxEAAAAAASUVORK5CYII=",
        "clove-export:ProgMenuViewView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAA2UExURQAAAP/NAP/zx/+WALQlGvnBvvaIgvAxI6BnA7TG0kNnfOHg4JKjru3s7P///7HDz+jn5wAAAEQeifgAAAASdFJOU///////////////////////AOK/vxIAAAAJcEhZcwAADsMAAA7DAcdvqGQAAADPSURBVDhPjZNXEsIwDAWVgg2kgO9/WZ6KG7EYNh/Rkza2wxBKDAEpmC4kKWma5yk3uyACP0ELmgUNWaD1FkKkaaFgWFCDMI8xrtzDXbCgBoTA9b0KJXTCgkV1XkMrrHoXSmiEKGfL5NAKQ0x4PLd9fFXB4X/hsAZagoUqnNYwwWp3BSvBdYV+7gijLeoZWLFq247xIa0CjXBkiKxQ2ICwF+NrfprQLtGRhZcniMEC9nBQ4Y09PPCnZ+GXwQIbV/hHxdcjAowR/BL8ZblgnNIHSHgjT4YFxEAAAAAASUVORK5CYII=",
        "clove-export:ProgMenuViewView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAVUExURQAAAPjoyuGGJ/bWivXEMYo5AAAAAEkaVQEAAAAHdFJOU////////wAaSwNGAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAkUlEQVQ4T8WT0Q6AIAhFwdL//+QuoNaAaqu2zpY57iF9IGo3QKCUnkMgThkGEZdCvES6ocKVgSMEXiND0PUzoVZ5hERA0YJBFCzXt+y84PpfXzI5AjWtT6Jguay68YLr//uStvGC6392Sfu6onMms30Uah/oA5jIXSg1HjQEGAU55tsxBRic5lPIf0CpW3xGaxuxOQ7ZGyb6oAAAAABJRU5ErkJggg==",
        "clove-export:ProgMenuViewView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAVUExURQAAAPjoyuGGJ/bWivXEMYo5AAAAAEkaVQEAAAAHdFJOU////////wAaSwNGAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAkUlEQVQ4T8WT0Q6AIAhFwdL//+QuoNaAaqu2zpY57iF9IGo3QKCUnkMgThkGEZdCvES6ocKVgSMEXiND0PUzoVZ5hERA0YJBFCzXt+y84PpfXzI5AjWtT6Jguay68YLr//uStvGC6392Sfu6onMms30Uah/oA5jIXSg1HjQEGAU55tsxBRic5lPIf0CpW3xGaxuxOQ7ZGyb6oAAAAABJRU5ErkJggg==",
        "clove-export:ProgMenuViewView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAOVBMVEUAAAAAAAB5SQTzxgD/9KTyngD/5jbyvgT///8WxO3vjgD+6UfvvFEAZXr9zQACAgL/+tL58bFZ1fKFDTchAAAAAXRSTlMAQObYZgAAANRJREFUeF6N0OmOhCAUhFHrLiyuPfP+DzsXRoIgmv7+mTpBwtQFYHoLzoU3ATJAjwIg5hCYgPG8LMQiwuT9gNgM4o9kASO33eOHXAaO1k4AICsdkGNKAcVA2Jp5/rj/xD5SAV8DkZBypXBW/+FGCeolZbhX4AdC4K8AIv1eAHIrtUBoRc6AWgnwNQN5SABxU9DMbTNBt5jviXgobO8F9Ii2Z7Ap7ul2AXHfl7ZdYwMG9eC3rQK8gfMdngDOd8AjsKbUI5jOoDoA6fwSoPd3gO019JX5D4RXE6szPAVdAAAAAElFTkSuQmCC",
        "clove-export:ProgMenuViewView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAeCAMAAAB61OwbAAAAOVBMVEUAAAAAAAB5SQTzxgD/9KTyngD/5jbyvgT///8WxO3vjgD+6UfvvFEAZXr9zQACAgL/+tL58bFZ1fKFDTchAAAAAXRSTlMAQObYZgAAANRJREFUeF6N0OmOhCAUhFHrLiyuPfP+DzsXRoIgmv7+mTpBwtQFYHoLzoU3ATJAjwIg5hCYgPG8LMQiwuT9gNgM4o9kASO33eOHXAaO1k4AICsdkGNKAcVA2Jp5/rj/xD5SAV8DkZBypXBW/+FGCeolZbhX4AdC4K8AIv1eAHIrtUBoRc6AWgnwNQN5SABxU9DMbTNBt5jviXgobO8F9Ii2Z7Ap7ul2AXHfl7ZdYwMG9eC3rQK8gfMdngDOd8AjsKbUI5jOoDoA6fwSoPd3gO019JX5D4RXE6szPAVdAAAAAElFTkSuQmCC",
        "clove-export:ProgMenuViewView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAMAAADzN3VRAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAABdUExURQAAAPfERf77a//1Kf/mGf/SCv2yAfKPAf////u/B/X3+PaoBO7x8tne4uHm6dri5cfR1c7X29bd4eWEAaGutvm1BbfGzmZucu+0Q6VGAMpkANp3AYEvANNzAAAAACfs3O0AAAAfdFJOU////////////////////////////////////////wDNGXYQAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQBQYWludC5ORVQgNS4xLjExiggWzgAAALhlWElmSUkqAAgAAAAFABoBBQABAAAASgAAABsBBQABAAAAUgAAACgBAwABAAAAAgAAADEBAgARAAAAWgAAAGmHBAABAAAAbAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAAAwAAkAcABAAAADAyMzABoAMAAQAAAAEAAAAFoAQAAQAAAJYAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAABjXUc7KPcjsAAAErSURBVChTdZLZcsMgDEVvtAAqCcFBZG36/5/ZgWx+aDVjI3RspCuBn48BWO9W7mazWW9XLhH9R/hvAmJeo7cHIQ1K8gm8VqIQEcMn1WMFVENEQgyqz9oxVMBERJG+ElREbIR+gJzNWDTYJBZU2CxnAJmIdHyWttttGgcoEU2iYoaU0q6UskspwUw0j/OyqmFf63I4HJZa9zDVjFEbMlmD17osS62OZpRH+KGlT1Qn6A9N84nUO46THNE7xQcBHMwBXv3k1RGY4VOPe8GZGvZ7YLwanVHcAXgq6EQNuFwvQCPqKGn+5QVdiFqLIbZGJB3FR9XwE7oEYRrGEqTjNMloaWdllmHMyn1eldnxkUdv18v35XrTkec9H8QY76P1AO4xTjlPMgfyHOXL/wUUkiPOLuaTjQAAAABJRU5ErkJggg==",
        "clove-export:ProgMenuViewView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAMAAADzN3VRAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAABdUExURQAAAPfERf77a//1Kf/mGf/SCv2yAfKPAf////u/B/X3+PaoBO7x8tne4uHm6dri5cfR1c7X29bd4eWEAaGutvm1BbfGzmZucu+0Q6VGAMpkANp3AYEvANNzAAAAACfs3O0AAAAfdFJOU////////////////////////////////////////wDNGXYQAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQBQYWludC5ORVQgNS4xLjExiggWzgAAALhlWElmSUkqAAgAAAAFABoBBQABAAAASgAAABsBBQABAAAAUgAAACgBAwABAAAAAgAAADEBAgARAAAAWgAAAGmHBAABAAAAbAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAAAwAAkAcABAAAADAyMzABoAMAAQAAAAEAAAAFoAQAAQAAAJYAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAABjXUc7KPcjsAAAErSURBVChTdZLZcsMgDEVvtAAqCcFBZG36/5/ZgWx+aDVjI3RspCuBn48BWO9W7mazWW9XLhH9R/hvAmJeo7cHIQ1K8gm8VqIQEcMn1WMFVENEQgyqz9oxVMBERJG+ElREbIR+gJzNWDTYJBZU2CxnAJmIdHyWttttGgcoEU2iYoaU0q6UskspwUw0j/OyqmFf63I4HJZa9zDVjFEbMlmD17osS62OZpRH+KGlT1Qn6A9N84nUO46THNE7xQcBHMwBXv3k1RGY4VOPe8GZGvZ7YLwanVHcAXgq6EQNuFwvQCPqKGn+5QVdiFqLIbZGJB3FR9XwE7oEYRrGEqTjNMloaWdllmHMyn1eldnxkUdv18v35XrTkec9H8QY76P1AO4xTjlPMgfyHOXL/wUUkiPOLuaTjQAAAABJRU5ErkJggg=="
    },
    "skins": {}
};

setSkinRegistryExtension("ProgMenuViewView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ProgMenuViewView: FC<ProgMenuViewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-prog-menu-view-view ${ className }` }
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
