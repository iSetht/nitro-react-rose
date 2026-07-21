/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type PetViewViewSlot = "age_text" | "avatar_image" | "breed_text" | "btn_buy_food" | "btn_kick" | "btn_move" | "btn_petrespect" | "btn_pettreat" | "btn_pick" | "btn_rotate" | "btn_train" | "button_list" | "buy_food" | "close" | "CMD_BUTTON" | "CMD_BUTTON_REGION" | "growth_status_text" | "growth_status_widget" | "image_container" | "info_border" | "infostand_element_list" | "kick" | "level_container" | "level_text" | "move" | "name_text" | "owner_text" | "petrespect" | "petrespect_container" | "petrespect_icon" | "petrespect_text" | "pettreat" | "pick" | "rarity_item_overlay_widget" | "rotate" | "skill_level_indicator" | "status_container" | "status_energy_bitmap" | "status_energy_container" | "status_energy_icon" | "status_energy_text" | "status_energy_value_text" | "status_experience_bitmap" | "status_experience_container" | "status_experience_icon" | "status_experience_text" | "status_experience_value_text" | "status_happiness_bitmap" | "status_happiness_container" | "status_happiness_icon" | "status_happiness_text" | "status_happiness_value_text" | "status_item_list_default" | "status_item_list_monsterplant" | "status_rarity_level" | "status_skill_text" | "status_wellbeing_bitmap" | "status_wellbeing_container" | "status_wellbeing_icon" | "status_wellbeing_text" | "status_wellbeing_value_text" | "train";

export interface PetViewViewProps
{
    className?: string;
    slots?: Partial<Record<PetViewViewSlot, ReactNode>>;
    visibility?: Partial<Record<PetViewViewSlot, boolean>>;
    captions?: Partial<Record<PetViewViewSlot, string>>;
    itemListOrder?: Partial<Record<PetViewViewSlot, PetViewViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "pet_view",
    "width": 1036,
    "height": 440,
    "nodes": [
        {
            "id": "0",
            "type": "itemlist_vertical",
            "attributes": {
                "x": "0",
                "y": "0",
                "width": "1036",
                "height": "440",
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
                        "height": "285",
                        "params": "17",
                        "style": "1",
                        "name": "info_border"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "closebutton",
                            "attributes": {
                                "x": "170",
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
                            "id": "0.0.1",
                            "type": "itemlist_vertical",
                            "attributes": {
                                "x": "10",
                                "y": "10",
                                "width": "173",
                                "height": "270",
                                "params": "16",
                                "style": "0",
                                "name": "infostand_element_list"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.1.0",
                                    "type": "text",
                                    "attributes": {
                                        "x": "84",
                                        "y": "0",
                                        "width": "4",
                                        "height": "4",
                                        "params": "208",
                                        "style": "0",
                                        "name": "name_text"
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
                                    "id": "0.0.1.1",
                                    "type": "text",
                                    "attributes": {
                                        "x": "84",
                                        "y": "4",
                                        "width": "4",
                                        "height": "4",
                                        "params": "208",
                                        "style": "0",
                                        "name": "breed_text"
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
                                    "id": "0.0.1.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "8",
                                        "width": "163",
                                        "height": "83",
                                        "params": "16",
                                        "style": "0",
                                        "name": "image_container",
                                        "width_max": "163"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.2.0",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "80",
                                                "height": "83",
                                                "params": "16",
                                                "style": "0",
                                                "name": "avatar_image",
                                                "width_max": "80"
                                            },
                                            "variables": [],
                                            "children": []
                                        },
                                        {
                                            "id": "0.0.1.2.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "76",
                                                "y": "0",
                                                "width": "95",
                                                "height": "78",
                                                "params": "16",
                                                "style": "0",
                                                "name": "level_container"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.2.1.0",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "24",
                                                        "y": "10",
                                                        "width": "46",
                                                        "height": "13",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "level_text",
                                                        "caption": "%24%7Bpet.level%7D"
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
                                                    "id": "0.0.1.2.1.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "31",
                                                        "width": "117",
                                                        "height": "13",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "status_skill_text",
                                                        "caption": "%24%7Binfostand.pet.text.skill%7D"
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
                                                            "value": "0xa4a4a4",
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
                                                    "id": "0.0.1.2.1.2",
                                                    "type": "bitmap",
                                                    "attributes": {
                                                        "x": "8",
                                                        "y": "47",
                                                        "width": "78",
                                                        "height": "18",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "skill_level_indicator"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.3",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "91",
                                        "width": "170",
                                        "height": "140",
                                        "params": "16",
                                        "style": "0",
                                        "name": "status_container"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.3.0",
                                            "type": "itemlist_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "142",
                                                "params": "16",
                                                "style": "0",
                                                "name": "status_item_list_default"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.1.3.0.0",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "169",
                                                        "height": "34",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "status_happiness_container"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.3.0.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "9",
                                                                "y": "1",
                                                                "width": "150",
                                                                "height": "13",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_happiness_text",
                                                                "caption": "%24%7Binfostand.pet.text.happiness%7D"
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
                                                            "id": "0.0.1.3.0.0.1",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "6",
                                                                "y": "17",
                                                                "width": "162",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_happiness_bitmap"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.1.3.0.0.2",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "82",
                                                                "y": "18",
                                                                "width": "4",
                                                                "height": "4",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_happiness_value_text"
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
                                                            "id": "0.0.1.3.0.0.3",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "16",
                                                                "width": "18",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_happiness_icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "bitmap_asset_name",
                                                                    "value": "icon_pet_happiness",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.1.3.0.1",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "34",
                                                        "width": "169",
                                                        "height": "34",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "status_experience_container"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.3.0.1.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "7",
                                                                "y": "1",
                                                                "width": "155",
                                                                "height": "13",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_experience_text",
                                                                "caption": "%24%7Binfostand.pet.text.experience%7D"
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
                                                            "id": "0.0.1.3.0.1.1",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "6",
                                                                "y": "17",
                                                                "width": "162",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_experience_bitmap"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.1.3.0.1.2",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "82",
                                                                "y": "18",
                                                                "width": "4",
                                                                "height": "4",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_experience_value_text"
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
                                                            "id": "0.0.1.3.0.1.3",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "16",
                                                                "width": "18",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_experience_icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "bitmap_asset_name",
                                                                    "value": "icon_pet_experience",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.1.3.0.2",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "68",
                                                        "width": "169",
                                                        "height": "34",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "status_energy_container"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.3.0.2.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "17",
                                                                "y": "1",
                                                                "width": "135",
                                                                "height": "13",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_energy_text",
                                                                "caption": "%24%7Binfostand.pet.text.energy%7D"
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
                                                            "id": "0.0.1.3.0.2.1",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "6",
                                                                "y": "17",
                                                                "width": "162",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_energy_bitmap"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.1.3.0.2.2",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "82",
                                                                "y": "18",
                                                                "width": "4",
                                                                "height": "4",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_energy_value_text"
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
                                                            "id": "0.0.1.3.0.2.3",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "16",
                                                                "width": "18",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_energy_icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "bitmap_asset_name",
                                                                    "value": "icon_pet_energy",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.1.3.0.3",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "102",
                                                        "width": "151",
                                                        "height": "18",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "status_rarity_level",
                                                        "caption": "%24%7Binfostand.pet.text.raritylevel%7D",
                                                        "height_min": "15"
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
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "margin_top",
                                                            "value": "5",
                                                            "type": "int"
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
                                            "id": "0.0.1.3.1",
                                            "type": "itemlist_vertical",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "170",
                                                "height": "137",
                                                "params": "16",
                                                "style": "0",
                                                "name": "status_item_list_monsterplant",
                                                "visible": "false"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "2",
                                                    "type": "int"
                                                },
                                                {
                                                    "key": "resize_on_item_update",
                                                    "value": "true",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.1.3.1.0",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "169",
                                                        "height": "34",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "status_wellbeing_container"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.1.3.1.0.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "12",
                                                                "y": "1",
                                                                "width": "144",
                                                                "height": "13",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_wellbeing_text",
                                                                "caption": "%24%7Binfostand.pet.text.wellbeing%7D"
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
                                                            "id": "0.0.1.3.1.0.1",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "6",
                                                                "y": "17",
                                                                "width": "162",
                                                                "height": "17",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_wellbeing_bitmap"
                                                            },
                                                            "variables": [],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.1.3.1.0.2",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "82",
                                                                "y": "18",
                                                                "width": "4",
                                                                "height": "4",
                                                                "params": "208",
                                                                "style": "0",
                                                                "name": "status_wellbeing_value_text"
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
                                                            "id": "0.0.1.3.1.0.3",
                                                            "type": "bitmap",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "16",
                                                                "width": "18",
                                                                "height": "18",
                                                                "params": "16",
                                                                "style": "0",
                                                                "name": "status_wellbeing_icon"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "bitmap_asset_name",
                                                                    "value": "icon_pet_wellbeing",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.1.3.1.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "17",
                                                        "y": "36",
                                                        "width": "136",
                                                        "height": "15",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "growth_status_text",
                                                        "caption": "%24%7Binfostand.pet.text.growth%7D"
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
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "margin_bottom",
                                                            "value": "2",
                                                            "type": "int"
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
                                                    "id": "0.0.1.3.1.2",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "36",
                                                        "y": "53",
                                                        "width": "99",
                                                        "height": "37",
                                                        "params": "147664",
                                                        "style": "0",
                                                        "name": "growth_status_widget"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "countdown",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "countdown:seconds",
                                                            "value": "12054",
                                                            "type": "int"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.1.3.1.3",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "92",
                                                        "width": "151",
                                                        "height": "15",
                                                        "params": "208",
                                                        "style": "0",
                                                        "name": "status_rarity_level",
                                                        "caption": "%24%7Binfostand.pet.text.raritylevel%7D",
                                                        "height_min": "15"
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
                                                            "value": "0xffffff",
                                                            "type": "hex"
                                                        },
                                                        {
                                                            "key": "margin_top",
                                                            "value": "-2",
                                                            "type": "int"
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
                                                    "id": "0.0.1.3.1.4",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "67",
                                                        "y": "109",
                                                        "width": "40",
                                                        "height": "28",
                                                        "params": "16",
                                                        "style": "0",
                                                        "name": "rarity_item_overlay_widget"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "rarity_item_overlay_preview",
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
                                    "id": "0.0.1.4",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "231",
                                        "width": "164",
                                        "height": "21",
                                        "params": "16",
                                        "style": "0",
                                        "name": "petrespect_container"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.1.4.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "14",
                                                "y": "5",
                                                "width": "137",
                                                "height": "13",
                                                "params": "208",
                                                "style": "0",
                                                "name": "petrespect_text",
                                                "caption": "%24%7Binfostand.text.petrespect%7D"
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
                                            "id": "0.0.1.4.1",
                                            "type": "bitmap",
                                            "attributes": {
                                                "x": "0",
                                                "y": "3",
                                                "width": "13",
                                                "height": "21",
                                                "params": "16",
                                                "style": "0",
                                                "name": "petrespect_icon"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.1.5",
                                    "type": "text",
                                    "attributes": {
                                        "x": "65",
                                        "y": "252",
                                        "width": "42",
                                        "height": "13",
                                        "params": "208",
                                        "style": "0",
                                        "name": "age_text",
                                        "caption": "%24%7Bpet.age%7D"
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
                                    "id": "0.0.1.6",
                                    "type": "text",
                                    "attributes": {
                                        "x": "22",
                                        "y": "265",
                                        "width": "128",
                                        "height": "13",
                                        "params": "208",
                                        "style": "0",
                                        "name": "owner_text",
                                        "caption": "%24%7Binfostand.text.petowner%7D"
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
                        "y": "295",
                        "width": "1000",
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
                                "width": "54",
                                "height": "25",
                                "params": "17",
                                "style": "1",
                                "name": "pick",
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
                                        "width": "139",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_pick",
                                        "caption": "%24%7Binfostand.button.pickup%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.1",
                            "type": "region",
                            "attributes": {
                                "x": "64",
                                "y": "0",
                                "width": "44",
                                "height": "25",
                                "params": "17",
                                "style": "1",
                                "name": "train",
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
                                        "width": "132",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_train",
                                        "caption": "%24%7Binfostand.button.train%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.2",
                            "type": "region",
                            "attributes": {
                                "x": "118",
                                "y": "0",
                                "width": "147",
                                "height": "25",
                                "params": "17",
                                "style": "1",
                                "name": "buy_food",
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
                                        "name": "btn_buy_food",
                                        "caption": "%24%7Binfostand.button.buyfood%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.3",
                            "type": "region",
                            "attributes": {
                                "x": "275",
                                "y": "0",
                                "width": "163",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "petrespect",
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
                                        "width": "165",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_petrespect",
                                        "caption": "%24%7Binfostand.button.petrespect%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.4",
                            "type": "region",
                            "attributes": {
                                "x": "275",
                                "y": "0",
                                "width": "163",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "pettreat",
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
                                        "width": "152",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_pettreat",
                                        "caption": "%24%7Binfostand.button.pettreat%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.5",
                            "type": "region",
                            "attributes": {
                                "x": "448",
                                "y": "0",
                                "width": "141",
                                "height": "25",
                                "params": "17",
                                "style": "1",
                                "name": "kick",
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
                                        "width": "143",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_kick",
                                        "caption": "%24%7Binfostand.button.petkick%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.6",
                            "type": "region",
                            "attributes": {
                                "x": "600",
                                "y": "0",
                                "width": "132",
                                "height": "25",
                                "params": "17",
                                "style": "0",
                                "name": "rotate",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.6.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "141",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_rotate",
                                        "caption": "%24%7Binfostand.button.rotate%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.1.7",
                            "type": "region",
                            "attributes": {
                                "x": "589",
                                "y": "0",
                                "width": "132",
                                "height": "25",
                                "params": "17",
                                "style": "1",
                                "name": "move",
                                "tags": "CMD_BUTTON_REGION"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.1.7.0",
                                    "type": "button",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "134",
                                        "height": "25",
                                        "params": "131089",
                                        "style": "1",
                                        "name": "btn_move",
                                        "caption": "%24%7Binfostand.button.move%7D",
                                        "tags": "CMD_BUTTON"
                                    },
                                    "variables": [
                                        {
                                            "key": "text_style",
                                            "value": "button_regular",
                                            "type": "String"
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

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const PetViewView: FC<PetViewViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-pet-view-view ${ className }` }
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
