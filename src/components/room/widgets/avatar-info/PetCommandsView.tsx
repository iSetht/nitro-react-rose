/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView } from '@/common/habbo';

export type PetCommandsViewSlot = "avatar_image" | "commands_container" | "image_container" | "pet_command_template" | "pet_commands" | "pet_name" | "status_skill_bitmap" | "status_skill_container" | "status_skill_icon" | "status_skill_text" | "status_skill_value_text";

export interface PetCommandsViewProps
{
    className?: string;
    slots?: Partial<Record<PetCommandsViewSlot, ReactNode>>;
    visibility?: Partial<Record<PetCommandsViewSlot, boolean>>;
    captions?: Partial<Record<PetCommandsViewSlot, string>>;
    itemListOrder?: Partial<Record<PetCommandsViewSlot, PetCommandsViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "pet_commands",
    "width": 195,
    "height": 462,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "27",
                "y": "30",
                "width": "195",
                "height": "462",
                "params": "32801",
                "style": "3",
                "caption": "%24%7Bwidgets.pet.commands.title%7D",
                "color": "0xff67a3bf",
                "tags": "pet_commands"
            },
            "variables": [
                {
                    "key": "help_page",
                    "value": "help/pets/training",
                    "type": "String"
                },
                {
                    "key": "margin_left",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "25",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "6",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "7",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "container",
                    "attributes": {
                        "x": "5",
                        "y": "7",
                        "width": "71",
                        "height": "90",
                        "params": "17",
                        "style": "3",
                        "name": "image_container",
                        "caption": "%24%7Bwidgets.pet.commands.title%7D"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "71",
                                "height": "90",
                                "params": "17",
                                "style": "3",
                                "name": "avatar_image",
                                "caption": "%24%7Bwidgets.pet.commands.title%7D"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "text",
                    "attributes": {
                        "x": "76",
                        "y": "43",
                        "width": "159",
                        "height": "17",
                        "params": "16",
                        "style": "3",
                        "name": "pet_name",
                        "caption": "%24%7Bwidgets.pet.commands.title%7D"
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
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "6",
                        "y": "103",
                        "width": "170",
                        "height": "279",
                        "params": "16",
                        "style": "3",
                        "name": "commands_container",
                        "caption": "%24%7Bwidgets.pet.commands.title%7D"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "button",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "84",
                                "height": "22",
                                "params": "131089",
                                "style": "3",
                                "name": "pet_command_template",
                                "width_min": "84",
                                "width_max": "84"
                            },
                            "variables": [],
                            "children": []
                        }
                    ]
                },
                {
                    "id": "0.3",
                    "type": "container",
                    "attributes": {
                        "x": "5",
                        "y": "400",
                        "width": "169",
                        "height": "20",
                        "params": "787473",
                        "style": "3",
                        "name": "status_skill_container"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.3.0",
                            "type": "bitmap",
                            "attributes": {
                                "x": "6",
                                "y": "1",
                                "width": "162",
                                "height": "17",
                                "params": "16",
                                "style": "3",
                                "name": "status_skill_bitmap"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.3.1",
                            "type": "text",
                            "attributes": {
                                "x": "82",
                                "y": "2",
                                "width": "4",
                                "height": "4",
                                "params": "208",
                                "style": "3",
                                "name": "status_skill_value_text"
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
                            "id": "0.3.2",
                            "type": "bitmap",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "18",
                                "height": "18",
                                "params": "16",
                                "style": "3",
                                "name": "status_skill_icon"
                            },
                            "variables": [
                                {
                                    "key": "bitmap_asset_name",
                                    "value": "icon_pet_experience",
                                    "type": "String"
                                }
                            ],
                            "children": []
                        },
                        {
                            "id": "0.3.3",
                            "type": "text",
                            "attributes": {
                                "x": "7",
                                "y": "1",
                                "width": "155",
                                "height": "17",
                                "params": "208",
                                "style": "3",
                                "name": "status_skill_text",
                                "caption": "%24%7Binfostand.pet.text.skill.next%7D",
                                "visible": "false"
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
};

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const PetCommandsView: FC<PetCommandsViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-pet-commands-view ${ className }` }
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
