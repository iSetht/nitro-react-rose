/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type ProductViewWidgetViewSlot = "#icon" | "bundleGrid" | "ctlg_description" | "ctlg_product_name" | "ctlg_teaserimg_1" | "main_container" | "product_image_widget" | "recyclable_icon" | "room_canvas" | "room_canvas_container" | "rotate_avatar_left" | "rotate_avatar_right" | "toggle_preview_magic" | "toggle_preview_zoom" | "tradeable_icon";

export interface ProductViewWidgetViewProps
{
    className?: string;
    slots?: Partial<Record<ProductViewWidgetViewSlot, ReactNode>>;
    visibility?: Partial<Record<ProductViewWidgetViewSlot, boolean>>;
    captions?: Partial<Record<ProductViewWidgetViewSlot, string>>;
    itemListOrder?: Partial<Record<ProductViewWidgetViewSlot, ProductViewWidgetViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "productViewWidget",
    "width": 360,
    "height": 348,
    "nodes": [
        {
            "id": "0",
            "type": "container",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "360",
                "height": "348",
                "params": "2064",
                "style": "0",
                "name": "main_container"
            },
            "variables": [],
            "children": [
                {
                    "id": "0.0",
                    "type": "bitmap",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "348",
                        "params": "2192",
                        "style": "0",
                        "name": "ctlg_teaserimg_1"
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
                    "id": "0.1",
                    "type": "region",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "348",
                        "params": "2193",
                        "style": "0",
                        "name": "room_canvas_container",
                        "color": "0xffff000000",
                        "background": "true",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "display_object_wrapper",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "360",
                                "height": "348",
                                "params": "2208",
                                "style": "3",
                                "name": "room_canvas"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.2",
                    "type": "container_button",
                    "attributes": {
                        "x": "300",
                        "y": "8",
                        "width": "25",
                        "height": "24",
                        "params": "65",
                        "style": "5",
                        "name": "rotate_avatar_left"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "icon",
                            "attributes": {
                                "x": "7",
                                "y": "7",
                                "width": "30",
                                "height": "30",
                                "params": "16",
                                "style": "2",
                                "color": "0x00"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.3",
                    "type": "container_button",
                    "attributes": {
                        "x": "329",
                        "y": "8",
                        "width": "25",
                        "height": "24",
                        "params": "65",
                        "style": "5",
                        "name": "rotate_avatar_right"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "icon",
                            "attributes": {
                                "x": "9",
                                "y": "7",
                                "width": "28",
                                "height": "29",
                                "params": "16",
                                "style": "3",
                                "color": "0x00"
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
                        "x": "331",
                        "y": "37",
                        "width": "20",
                        "height": "22",
                        "params": "65",
                        "style": "3",
                        "dynamic_style": "button",
                        "name": "toggle_preview_zoom",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.4.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "3",
                                "y": "0",
                                "width": "13",
                                "height": "22",
                                "params": "16",
                                "style": "3",
                                "tags": "%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:ProductViewWidgetView:0",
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
                                },
                                {
                                    "key": "fit_size_to_contents",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.5",
                    "type": "region",
                    "attributes": {
                        "x": "331",
                        "y": "63",
                        "width": "22",
                        "height": "22",
                        "params": "65",
                        "style": "3",
                        "dynamic_style": "button",
                        "name": "toggle_preview_magic",
                        "treshold": "0"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.5.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "-10",
                                "y": "0",
                                "width": "41",
                                "height": "22",
                                "params": "16",
                                "style": "3",
                                "tags": "%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:ProductViewWidgetView:1",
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
                                },
                                {
                                    "key": "fit_size_to_contents",
                                    "value": "true",
                                    "type": "Boolean"
                                }
                            ],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.6",
                    "type": "widget",
                    "attributes": {
                        "x": "0",
                        "y": "278",
                        "width": "360",
                        "height": "4",
                        "params": "1168",
                        "style": "100",
                        "visible": "false"
                    },
                    "variables": [
                        {
                            "key": "widget_type",
                            "value": "separator",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.7",
                    "type": "scrollable_itemgrid_vertical",
                    "attributes": {
                        "x": "11",
                        "y": "88",
                        "width": "137",
                        "height": "76",
                        "params": "16",
                        "style": "3",
                        "name": "bundleGrid"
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
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.8",
                    "type": "widget",
                    "attributes": {
                        "x": "0",
                        "y": "0",
                        "width": "360",
                        "height": "200",
                        "params": "16",
                        "style": "3",
                        "name": "product_image_widget"
                    },
                    "variables": [
                        {
                            "key": "widget_type",
                            "value": "product_image",
                            "type": "String"
                        }
                    ],
                    "children": []
                },
                {
                    "id": "0.9",
                    "type": "itemlist_vertical",
                    "attributes": {
                        "x": "5",
                        "y": "12",
                        "width": "280",
                        "height": "64",
                        "params": "16",
                        "style": "3"
                    },
                    "variables": [
                        {
                            "key": "resize_on_item_update",
                            "value": "true",
                            "type": "Boolean"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.9.0",
                            "type": "formatted_text",
                            "attributes": {
                                "x": "5",
                                "y": "0",
                                "width": "280",
                                "height": "17",
                                "params": "0",
                                "style": "3",
                                "name": "ctlg_product_name",
                                "caption": "product"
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
                                    "key": "text_style",
                                    "value": "u_bold",
                                    "type": "String"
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
                            "id": "0.9.1",
                            "type": "formatted_text",
                            "attributes": {
                                "x": "5",
                                "y": "17",
                                "width": "280",
                                "height": "15",
                                "params": "0",
                                "style": "3",
                                "name": "ctlg_description",
                                "caption": "description"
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
                                    "key": "text_style",
                                    "value": "u_small",
                                    "type": "String"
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
                                    "key": "word_wrap",
                                    "value": "true",
                                    "type": "Boolean"
                                },
                                {
                                    "key": "italic",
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
                            "id": "0.9.2",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "5",
                                "y": "32",
                                "width": "40",
                                "height": "16",
                                "params": "0",
                                "style": "3",
                                "name": "tradeable_icon",
                                "visible": "false",
                                "clipping": "false"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:ProductViewWidgetView:2",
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
                            "id": "0.9.3",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "5",
                                "y": "48",
                                "width": "28",
                                "height": "16",
                                "params": "0",
                                "style": "3",
                                "name": "recyclable_icon",
                                "visible": "false",
                                "clipping": "false"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:ProductViewWidgetView:3",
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
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:ProductViewWidgetView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAWCAYAAAAb+hYkAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyRpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoTWFjaW50b3NoKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDpCQTk0NDhBOTMzMjcxMUU0OUI3MzkzRjE4NUQwNDNCQyIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDpCQTk0NDhBQTMzMjcxMUU0OUI3MzkzRjE4NUQwNDNCQyI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkJBOTQ0OEE3MzMyNzExRTQ5QjczOTNGMTg1RDA0M0JDIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkJBOTQ0OEE4MzMyNzExRTQ5QjczOTNGMTg1RDA0M0JDIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+n81OIAAAATZJREFUeNpilJYWZ0AGT5++/M+ABoBqGJH5TOgaQoN8GY4fPw7HID6GQSCboLb9Byr6P2/ePJACOAbxQeIgNlwtsgagqRDF3ccQGMgHiSNrZIAJwm0AKQzt/f//5z0wDdMIkocbCrMFWQOKJiSNMHUs6CH1f0kgBptx0gsUNRiaGGPWwzXA2AxmlgwYQd7X3cYAdDMDQ6kVhgIwHygOkgepAwNxEcH/pIQeWD0oCJE14osnkDqQekZYuP/5+ev/yzfvwSnA0wcRGNu3rGdYvW4zyGAGFnY2cHJiRE57MI0gANIMUgz1AlwDRtqDSYA8XVRaBQkcJHF4CONK5cg24U3lMDAhSIVhQZAcw+EyO2zS2DURAoNA07lLlxnO3nmGVQ4j9JDjClscYU3lIAXQZIU1jkAAIMAAgoLmew7c4j8AAAAASUVORK5CYII=",
        "clove-export:ProductViewWidgetView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAWBAMAAACvYqi9AAAAGFBMVEX///8AAAAAAADtlTT/wmkAAAD/6za8AABKnYrWAAAAA3RSTlMAADNFpqXIAAAAiklEQVR4XqXQwQ3CMAwF0I6AGaESE3wgA9ji3CayMgCVFyhV18dwqAj4UIkvn97hW3bnIU+vqiPRodvieDw9bFp+9WzTZbeKBArhQGeg3eamWtdVVT+1L2bee7X70KjIzUyEG62AKyMNbW95adtL7w7hkf5RBiJd5khzCRS5YKfWlGv6Vr/OZ/vkE0g2Mf4EpIq/AAAAAElFTkSuQmCC",
        "clove-export:ProductViewWidgetView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAQBAMAAACW+SCeAAAAJFBMVEX///8AAADSFBT/MzPQnk7SFBT/9+H/56yWczEAAAB/YCb/1YUgvV6jAAAAA3RSTlMAAAD6dsTeAAAA7ElEQVR4Xk3PvWrDMBSG4W/V6GwdM3YWGbRrqOvRk29AJWQPMV4LgXpRK/9w9g4lXU2cVjfXTxWFGow4Dy8cCYAIUBR3Iq9FkSdAOSfY3I9aN29biHOeODnqhkbd0tw+hTHGJ6l3kv4jB6bToYrf11Y3ULWeD59xue4xxeXy/jHuPMZd3bw8XqqYMFr7FQzDJpjB2kic42JvK5FxMF1vq9hCLfZh7YNhiGBu3bOtPFRFOwXDkHimLh4YaGtaAsYdtQSYnta+1Wm9nm/dOYU5LfPlhxz+pkPp8zPVUOYQEMV91IaHF/z7lIj/G34ADQNy/t9PfnoAAAAASUVORK5CYII=",
        "clove-export:ProductViewWidgetView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAQBAMAAAD34QLcAAAAJ1BMVEX///8AAADSFBTv7+/SFBQCZwBmy2ZnzWdmzWYAAADw8PCZ/5r/MzM3iRvUAAAAA3RSTlMAAAD6dsTeAAAAtUlEQVR4XkXPsQrCMBAG4FszZnR0dA4Vqk8QyFaqRUep9QmsL2Bca9PloFtx0FV8gy6FPJR/WtAMgS//cbkjIsaRcsZ8l5JIKNWpetF4r+s5kbuV5fkJwYHXdG9j0zObvppYxF6TMD7woNa2QdD0RoNRZC/tgFDjJpftNhZEASgexzzK2wEhgW5rbZK0A8KR3emtlmObUMCu+KRZ7EPr8NHE/xjF7TckjSu8VpWANcJpQbwyQ1/5DF6VkRumuAAAAABJRU5ErkJggg=="
    },
    "skins": {}
};

setSkinRegistryExtension("ProductViewWidgetView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const ProductViewWidgetView: FC<ProductViewWidgetViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-product-view-widget-view ${ className }` }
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

