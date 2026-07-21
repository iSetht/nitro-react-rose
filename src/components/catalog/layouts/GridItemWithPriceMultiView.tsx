/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type GridItemWithPriceMultiViewSlot = "amount_text_left" | "amount_text_right" | "badge_add_on" | "bg" | "border_outline" | "bundleCounter" | "clubLevelIcon" | "currency_indicator_bitmap_left" | "currency_indicator_bitmap_right" | "image" | "image_wide" | "ITEM_HILIGHT" | "ITEM_HILIGHT_TOP" | "multiContainer" | "multiCounter" | "plus" | "small_container" | "totalprice_container" | "unique_item_background_bitmap" | "unique_item_overlay_container" | "unique_item_sold_out_bitmap" | "wide_container";

export interface GridItemWithPriceMultiViewProps
{
    className?: string;
    slots?: Partial<Record<GridItemWithPriceMultiViewSlot, ReactNode>>;
    visibility?: Partial<Record<GridItemWithPriceMultiViewSlot, boolean>>;
    captions?: Partial<Record<GridItemWithPriceMultiViewSlot, string>>;
    itemListOrder?: Partial<Record<GridItemWithPriceMultiViewSlot, GridItemWithPriceMultiViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "gridItem_with_price_multi",
    "width": 53,
    "height": 74,
    "nodes": [
        {
            "id": "0",
            "type": "region",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "53",
                "height": "74",
                "params": "17",
                "style": "3",
                "treshold": "0",
                "width_min": "53",
                "width_max": "73"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "53",
                        "height": "74",
                        "params": "16",
                        "style": "3",
                        "name": "bg",
                        "visible": "false"
                    },
                    "variables": [],
                    "children": []
                },
                {
                    "id": "0.1",
                    "type": "border",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "53",
                        "height": "74",
                        "params": "2192",
                        "style": "2",
                        "color": "0xffa1a19b",
                        "tags": "ITEM_HILIGHT"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "border",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "53",
                                "height": "74",
                                "params": "2192",
                                "style": "3",
                                "name": "border_outline",
                                "color": "0x063c5e9"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.0.0",
                                    "type": "border",
                                    "attributes": {
                                        "x": "2",
                                        "y": "2",
                                        "width": "49",
                                        "height": "70",
                                        "params": "2192",
                                        "style": "3"
                                    },
                                    "variables": [],
                                    "children": []
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "6",
                        "y": "2",
                        "width": "60",
                        "height": "36",
                        "params": "24",
                        "style": "3",
                        "name": "wide_container"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "60",
                                "height": "36",
                                "params": "16",
                                "style": "3",
                                "name": "image_wide"
                            },
                            "variables": [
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
                    "id": "0.3",
                    "type": "bitmap",
                    "attributes": {
                        "x": "8",
                        "y": "2",
                        "width": "10",
                        "height": "10",
                        "params": "16",
                        "style": "0",
                        "name": "badge_add_on"
                    },
                    "variables": [
                        {
                            "key": "handle_bitmap_disposing",
                            "value": "false",
                            "type": "Boolean"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.4",
                    "type": "container",
                    "attributes": {
                        "x": "8",
                        "y": "2",
                        "width": "36",
                        "height": "36",
                        "params": "17",
                        "style": "3",
                        "name": "small_container",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "36",
                                "height": "36",
                                "params": "16",
                                "style": "0",
                                "name": "unique_item_background_bitmap",
                                "visible": "false",
                                "background": "true"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:GridItemWithPriceMultiView:0",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.4.1",
                            "type": "bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "36",
                                "height": "36",
                                "params": "16",
                                "style": "0",
                                "name": "image"
                            },
                            "variables": [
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
                            "id": "0.4.2",
                            "type": "widget",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "36",
                                "height": "36",
                                "params": "16",
                                "style": "0",
                                "name": "unique_item_overlay_container",
                                "visible": "false"
                            },
                            "variables": [
                                {
                                    "key": "widget_type",
                                    "value": "limited_item_overlay_grid",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.4.3",
                            "type": "icon",
                            "attributes": {
                                "x": "15",
                                "y": "2",
                                "width": "19",
                                "height": "10",
                                "params": "394320",
                                "style": "0",
                                "name": "clubLevelIcon"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.4.4",
                            "type": "text",
                            "attributes": {
                                "x": "18",
                                "y": "18",
                                "width": "4",
                                "height": "4",
                                "params": "176",
                                "style": "0",
                                "name": "bundleCounter"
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
                                    "value": "Volter Bold",
                                    "type": "String"
                                },
                                {
                                    "key": "text_color",
                                    "value": "0xcccc66",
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
                            "id": "0.4.5",
                            "type": "border",
                            "attributes": {
                                "x": "18",
                                "y": "21",
                                "width": "17",
                                "height": "13",
                                "params": "393232",
                                "style": "2",
                                "name": "multiContainer",
                                "color": "0x0ff3300"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.4.5.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "3",
                                        "y": "0",
                                        "width": "4",
                                        "height": "4",
                                        "params": "16",
                                        "style": "0",
                                        "name": "multiCounter"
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
                                            "key": "text_color",
                                            "value": "0xcccc66",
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
                        },
                        {
                            "id": "0.4.6",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "7",
                                "width": "36",
                                "height": "29",
                                "params": "16",
                                "style": "0",
                                "name": "unique_item_sold_out_bitmap",
                                "visible": "false"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:GridItemWithPriceMultiView:1",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.4.7",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "36",
                                "height": "36",
                                "params": "16",
                                "style": "3",
                                "visible": "false",
                                "tags": "ITEM_HILIGHT_TOP"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:GridItemWithPriceMultiView:2",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.5",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "19",
                        "y": "36",
                        "width": "32",
                        "height": "19",
                        "params": "409680",
                        "style": "3",
                        "name": "totalprice_container"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "1",
                            "type": "int"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.5.0",
                            "type": "text",
                            "attributes": {
                                "x": "0",
                                "y": "2",
                                "width": "17",
                                "height": "17",
                                "params": "262160",
                                "style": "3",
                                "name": "amount_text_left",
                                "caption": "00"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "left",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "bold",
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
                            "id": "0.5.1",
                            "type": "icon",
                            "attributes": {
                                "x": "18",
                                "y": "4",
                                "width": "14",
                                "height": "15",
                                "params": "16",
                                "style": "35",
                                "name": "currency_indicator_bitmap_left"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.6",
                    "type": "itemlist_horizontal",
                    "attributes": {
                        "x": "8",
                        "y": "51",
                        "width": "43",
                        "height": "19",
                        "params": "409680",
                        "style": "3",
                        "name": "totalprice_container"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "1",
                            "type": "int"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.6.0",
                            "type": "text",
                            "attributes": {
                                "x": "0",
                                "y": "2",
                                "width": "10",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "name": "plus",
                                "caption": "+"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "left",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "bold",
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
                            "id": "0.6.1",
                            "type": "text",
                            "attributes": {
                                "x": "11",
                                "y": "2",
                                "width": "17",
                                "height": "17",
                                "params": "262160",
                                "style": "3",
                                "name": "amount_text_right",
                                "caption": "00"
                            },
                            "variables": [
                                {
                                    "key": "auto_size",
                                    "value": "left",
                                    "type": "String"
                                },
                                {
                                    "key": "mouse_wheel_enabled",
                                    "value": "false",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "bold",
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
                            "id": "0.6.2",
                            "type": "icon",
                            "attributes": {
                                "x": "29",
                                "y": "4",
                                "width": "14",
                                "height": "15",
                                "params": "16",
                                "style": "35",
                                "name": "currency_indicator_bitmap_right"
                            },
                            "variables": [],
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
        "clove-export:GridItemWithPriceMultiView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkBAMAAAATLoWrAAAAD1BMVEX///8xaGP///+15ODg8esh8wFFAAAAAXRSTlMAQObYZgAAADdJREFUeF7tyMENABAQRcFHBcgWgBa2gk30X5P7j6OTmOOQqijYEoG5eKZ+TRE0rUHW6lcLLQ4208Jv5maazbsAAAAASUVORK5CYII=",
        "clove-export:GridItemWithPriceMultiView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAdBAMAAAAwW9POAAAAHlBMVEX///8AAAAAAAD4PwYAAAD////GMgXJNQj5bUHHVzRPZUJOAAAAA3RSTlMAADNFpqXIAAAAv0lEQVR4XmXNwQ3DIAyGUR8yQLpBwwquUc4pEgMgWAAl6j0rMEIGrqExpOQ/fnoYuM3cS+rCYLBL5o1z6ggv/ROeKCE8ShdS5uj4J0i+pEaQMHyOk8irGChdiMfAaT5gqEI7clFjAvu74bPADTGnPadVB/S68CUrcrQy0TEXo7JyK0UfCnkZNYElFxjprZBFqRGs38jFeBKlYMwKNxTyBCgKG4GSdBQyPfI47ZXIbL3S0i6kJSFtlbTJR22gHv2+qjVNwKzzvjsAAAAASUVORK5CYII=",
        "clove-export:GridItemWithPriceMultiView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqBAMAAAA37dRoAAAAD1BMVEX///8AAAAAAAD///8AAAChngBBAAAAA3RSTlMAfwBS0aHnAAAASklEQVR4Xu3SwQmAQAxE0XHdAhQsIGwFwqSASLb/mrxnsABh3/GfP0afVQxYsvKGThVIoqIjb6n7r+uqq369TuW4qB5sUx2wU7UXfCszmsWstbgAAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("GridItemWithPriceMultiView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const GridItemWithPriceMultiView: FC<GridItemWithPriceMultiViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-grid-item-with-price-multi-view ${ className }` }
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

