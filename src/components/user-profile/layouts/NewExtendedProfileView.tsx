/* eslint-disable quotes */
import { FC, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { LocalizeText } from '@/api';
import { HabboLayoutDefinition, HabboLayoutView, setSkinRegistryExtension, SkinRegistryExtension } from '@/common/habbo';

export type NewExtendedProfileViewSlot = "#icon" | "addasfriend_button" | "all_groups" | "avatar" | "avatar_image" | "badge_0" | "badge_1" | "badge_2" | "badge_3" | "badge_4" | "badgeCount" | "badgeCountLabel" | "badgeCountRegion" | "badgeRank" | "badges" | "block_button" | "blocked_bg" | "blocked_container" | "blocked_html" | "bobba_friend_name_link_region" | "bobba_friend_name_link_text" | "bobba_head" | "bobba_txt" | "bottom" | "bottom_container" | "change_badges" | "change_looks" | "change_own_attributes" | "frank_stop" | "friend_count" | "friend_request_sent_txt" | "friendstatus" | "full_profile_hidden" | "group_cont" | "group_details" | "groups_list" | "heart_friend_name_link_region" | "heart_friend_name_link_text" | "heart_head" | "heart_txt" | "hidden_icon" | "levelLabel" | "levelRegion" | "levelValue" | "middle" | "motto_txt" | "offline_icon" | "ok_icon" | "online_icon" | "online_offline_container" | "rel_status_label_txt" | "relationship_bobba" | "relationship_heart" | "relationship_smile" | "relationships" | "rooms_button" | "rooms_link_text" | "smile_friend_name_link_region" | "smile_friend_name_link_text" | "smile_head" | "smile_txt" | "spacer" | "status" | "status_txt" | "top" | "top_left" | "top_right" | "total_group_count" | "user_activity_points" | "user_created" | "user_info" | "user_last_login" | "user_name";

export interface NewExtendedProfileViewProps
{
    className?: string;
    slots?: Partial<Record<NewExtendedProfileViewSlot, ReactNode>>;
    visibility?: Partial<Record<NewExtendedProfileViewSlot, boolean>>;
    captions?: Partial<Record<NewExtendedProfileViewSlot, string>>;
    itemListOrder?: Partial<Record<NewExtendedProfileViewSlot, NewExtendedProfileViewSlot[]>>;
    initialActiveTabs?: Record<string, string>;
    resolveCaption?: (caption: string) => string;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onTabChange?: (contextName: string, tabName: string) => void;
    onClose?: () => void;
}

const layout: HabboLayoutDefinition = {
    "name": "new_extended_profile",
    "width": 521,
    "height": 537,
    "nodes": [
        {
            "id": "0",
            "type": "frame",
            "attributes": {
                "x": "2",
                "y": "-2",
                "width": "521",
                "height": "537",
                "params": "33025",
                "style": "3",
                "caption": "%24%7Bextendedprofile.caption%7D",
                "color": "0xff418db0"
            },
            "variables": [
                {
                    "key": "margin_left",
                    "value": "3",
                    "type": "int"
                },
                {
                    "key": "margin_top",
                    "value": "36",
                    "type": "int"
                },
                {
                    "key": "margin_right",
                    "value": "3",
                    "type": "int"
                },
                {
                    "key": "margin_bottom",
                    "value": "3",
                    "type": "int"
                }
            ],
            "children": [
                {
                    "id": "0.0",
                    "type": "itemlist",
                    "attributes": {
                        "x": "6",
                        "y": "-1",
                        "width": "500",
                        "height": "495",
                        "params": "16",
                        "style": "3"
                    },
                    "variables": [
                        {
                            "key": "spacing",
                            "value": "6",
                            "type": "int"
                        }
                    ],
                    "children": [
                        {
                            "id": "0.0.0",
                            "type": "itemlist_horizontal",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "500",
                                "height": "207",
                                "params": "16",
                                "style": "3",
                                "name": "top"
                            },
                            "variables": [
                                {
                                    "key": "spacing",
                                    "value": "8",
                                    "type": "int"
                                },
                                {
                                    "key": "auto_arrange_items",
                                    "value": "false",
                                    "type": "Boolean"
                                }
                            ],
                            "children": [
                                {
                                    "id": "0.0.0.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "16",
                                        "width": "257",
                                        "height": "192",
                                        "params": "16",
                                        "style": "100",
                                        "name": "top_left"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.0.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "0",
                                                "width": "56",
                                                "height": "113",
                                                "params": "16",
                                                "style": "100",
                                                "name": "avatar"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.0.0",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "10",
                                                        "y": "0",
                                                        "width": "34",
                                                        "height": "84",
                                                        "params": "787536",
                                                        "style": "100",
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
                                                        }
                                                    ],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.0.0.1",
                                            "type": "itemlist",
                                            "attributes": {
                                                "x": "56",
                                                "y": "-4",
                                                "width": "200",
                                                "height": "118",
                                                "params": "16",
                                                "style": "100",
                                                "name": "user_info"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_arrange_items",
                                                    "value": "false",
                                                    "type": "Boolean"
                                                }
                                            ],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.1.0",
                                                    "type": "formatted_text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "141",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "user_name",
                                                        "caption": "%24%7Bextendedprofile.username%7D"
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
                                                    "id": "0.0.0.0.1.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "16",
                                                        "width": "200",
                                                        "height": "30",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "motto_txt"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "u_italic",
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
                                                    "id": "0.0.0.0.1.2",
                                                    "type": "formatted_text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "46",
                                                        "width": "129",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "user_created",
                                                        "caption": "%24%7Bextendedprofile.created%7D"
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
                                                    "id": "0.0.0.0.1.3",
                                                    "type": "formatted_text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "78",
                                                        "width": "161",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "user_activity_points",
                                                        "caption": "%24%7Bextendedprofile.activitypoints%7D",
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
                                                },
                                                {
                                                    "id": "0.0.0.0.1.4",
                                                    "type": "formatted_text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "62",
                                                        "width": "137",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "user_last_login",
                                                        "caption": "%24%7Bextendedprofile.last.login%7D"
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
                                                    "id": "0.0.0.0.1.5",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "94",
                                                        "width": "200",
                                                        "height": "1",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.0.0.1.6",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "95",
                                                        "width": "198",
                                                        "height": "27",
                                                        "params": "144",
                                                        "style": "100",
                                                        "name": "status"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "spacing",
                                                            "value": "5",
                                                            "type": "int"
                                                        },
                                                        {
                                                            "key": "auto_arrange_items",
                                                            "value": "false",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": [
                                                        {
                                                            "id": "0.0.0.0.1.6.0",
                                                            "type": "container",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "0",
                                                                "width": "40",
                                                                "height": "23",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "online_offline_container"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.0.0.1.6.0.0",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "3",
                                                                        "width": "40",
                                                                        "height": "18",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "offline_icon"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "${image.library.url}guilds/offline_icon.png",
                                                                            "type": "String"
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
                                                                    "id": "0.0.0.0.1.6.0.1",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "1",
                                                                        "y": "3",
                                                                        "width": "37",
                                                                        "height": "18",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "online_icon"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "${image.library.url}guilds/online_icon.png",
                                                                            "type": "String"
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
                                                                    "id": "0.0.0.0.1.6.0.2",
                                                                    "type": "static_bitmap",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "3",
                                                                        "width": "40",
                                                                        "height": "18",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "hidden_icon",
                                                                        "visible": "false"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "asset_uri",
                                                                            "value": "${image.library.url}guilds/hidden_icon.png",
                                                                            "type": "String"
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
                                                            "id": "0.0.0.0.1.6.1",
                                                            "type": "container",
                                                            "attributes": {
                                                                "x": "45",
                                                                "y": "0",
                                                                "width": "140",
                                                                "height": "23",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "friendstatus",
                                                                "width_max": "140",
                                                                "height_min": "23",
                                                                "height_max": "23"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.0.0.1.6.1.0",
                                                                    "type": "icon",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "5",
                                                                        "width": "16",
                                                                        "height": "16",
                                                                        "params": "16",
                                                                        "style": "8",
                                                                        "name": "ok_icon",
                                                                        "color": "0x03ce600",
                                                                        "visible": "false"
                                                                    },
                                                                    "variables": [],
                                                                    "children": []
                                                                },
                                                                {
                                                                    "id": "0.0.0.0.1.6.1.1",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "16",
                                                                        "y": "4",
                                                                        "width": "132",
                                                                        "height": "17",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "status_txt",
                                                                        "caption": "%24%7Bextendedprofile.friend%7D",
                                                                        "color": "0x00",
                                                                        "visible": "false"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "auto_size",
                                                                            "value": "left",
                                                                            "type": "String"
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
                                                                    "id": "0.0.0.0.1.6.1.2",
                                                                    "type": "text",
                                                                    "attributes": {
                                                                        "x": "0",
                                                                        "y": "4",
                                                                        "width": "189",
                                                                        "height": "17",
                                                                        "params": "16",
                                                                        "style": "0",
                                                                        "name": "friend_request_sent_txt",
                                                                        "caption": "%24%7Bextendedprofile.friendrequestsent%7D",
                                                                        "color": "0x00"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "auto_size",
                                                                            "value": "left",
                                                                            "type": "String"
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
                                                                    "id": "0.0.0.0.1.6.1.3",
                                                                    "type": "button",
                                                                    "attributes": {
                                                                        "x": "12",
                                                                        "y": "0",
                                                                        "width": "105",
                                                                        "height": "23",
                                                                        "params": "131089",
                                                                        "style": "3",
                                                                        "name": "addasfriend_button",
                                                                        "caption": "%24%7Bextendedprofile.addasafriend%7D",
                                                                        "visible": "false",
                                                                        "width_min": "105",
                                                                        "width_max": "105"
                                                                    },
                                                                    "variables": [
                                                                        {
                                                                            "key": "text_style",
                                                                            "value": "button_shiny_regular",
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
                                        },
                                        {
                                            "id": "0.0.0.0.2",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "117",
                                                "width": "257",
                                                "height": "15",
                                                "params": "16",
                                                "style": "100",
                                                "name": "change_own_attributes"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.2.0",
                                                    "type": "link",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "160",
                                                        "height": "16",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "change_looks",
                                                        "caption": "%24%7Bextended.profile.change.looks%7D",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "il_link_regular",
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
                                                    "id": "0.0.0.0.2.1",
                                                    "type": "link",
                                                    "attributes": {
                                                        "x": "85",
                                                        "y": "0",
                                                        "width": "169",
                                                        "height": "16",
                                                        "params": "262209",
                                                        "style": "100",
                                                        "name": "change_badges",
                                                        "caption": "%24%7Bextended.profile.change.badges%7D",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "il_link_regular",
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
                                        },
                                        {
                                            "id": "0.0.0.0.3",
                                            "type": "border",
                                            "attributes": {
                                                "x": "1",
                                                "y": "136",
                                                "width": "256",
                                                "height": "55",
                                                "params": "16",
                                                "style": "2",
                                                "name": "badges",
                                                "color": "0xffafafaf"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.0.3.0",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "7",
                                                        "y": "6",
                                                        "width": "42",
                                                        "height": "42",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "badge_0",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "badge_image",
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
                                                },
                                                {
                                                    "id": "0.0.0.0.3.1",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "57",
                                                        "y": "6",
                                                        "width": "42",
                                                        "height": "42",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "badge_1",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "badge_image",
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
                                                },
                                                {
                                                    "id": "0.0.0.0.3.2",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "107",
                                                        "y": "6",
                                                        "width": "42",
                                                        "height": "42",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "badge_2",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "badge_image",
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
                                                },
                                                {
                                                    "id": "0.0.0.0.3.3",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "157",
                                                        "y": "6",
                                                        "width": "42",
                                                        "height": "42",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "badge_3",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "badge_image",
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
                                                },
                                                {
                                                    "id": "0.0.0.0.3.4",
                                                    "type": "widget",
                                                    "attributes": {
                                                        "x": "207",
                                                        "y": "6",
                                                        "width": "42",
                                                        "height": "42",
                                                        "params": "1",
                                                        "style": "100",
                                                        "name": "badge_4",
                                                        "treshold": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "widget_type",
                                                            "value": "badge_image",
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
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.0.1",
                                    "type": "container",
                                    "attributes": {
                                        "x": "265",
                                        "y": "12",
                                        "width": "1",
                                        "height": "192",
                                        "params": "16",
                                        "style": "8",
                                        "name": "spacer",
                                        "color": "0xffffafafaf",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.0.2",
                                    "type": "container",
                                    "attributes": {
                                        "x": "274",
                                        "y": "13",
                                        "width": "226",
                                        "height": "192",
                                        "params": "16",
                                        "style": "100",
                                        "name": "top_right"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.0.2.0",
                                            "type": "formatted_text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "5",
                                                "width": "161",
                                                "height": "16",
                                                "params": "16",
                                                "style": "100",
                                                "name": "friend_count",
                                                "caption": "%24%7Bextendedprofile.friends.count%7D"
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
                                            "id": "0.0.0.2.1",
                                            "type": "formatted_text",
                                            "attributes": {
                                                "x": "0",
                                                "y": "24",
                                                "width": "150",
                                                "height": "17",
                                                "params": "16",
                                                "style": "100",
                                                "name": "rel_status_label_txt",
                                                "caption": "%24%7Bextendedprofile.relstatus%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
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
                                            "type": "itemlist",
                                            "attributes": {
                                                "x": "0",
                                                "y": "39",
                                                "width": "227",
                                                "height": "156",
                                                "params": "16",
                                                "style": "100",
                                                "name": "relationships"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.0.2.2.0",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "227",
                                                        "height": "47",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "relationship_heart"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.0.2.2.0.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "15",
                                                                "width": "16",
                                                                "height": "14",
                                                                "params": "16",
                                                                "style": "100"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:NewExtendedProfileView:0",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.0.1",
                                                            "type": "border",
                                                            "attributes": {
                                                                "x": "23",
                                                                "y": "11",
                                                                "width": "202",
                                                                "height": "22",
                                                                "params": "16",
                                                                "style": "2"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.0.2.2.0.1.0",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "7",
                                                                        "y": "3",
                                                                        "width": "160",
                                                                        "height": "16",
                                                                        "params": "17",
                                                                        "style": "100",
                                                                        "name": "heart_friend_name_link_region",
                                                                        "caption": "%24%7Bextended.profile.relationship.add.friends%7D",
                                                                        "treshold": "0",
                                                                        "width_max": "160"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.0.0.2.2.0.1.0.0",
                                                                            "type": "text",
                                                                            "attributes": {
                                                                                "x": "0",
                                                                                "y": "0",
                                                                                "width": "151",
                                                                                "height": "16",
                                                                                "params": "16",
                                                                                "style": "100",
                                                                                "name": "heart_friend_name_link_text",
                                                                                "caption": "%24%7Bextendedprofile.add.friends%7D",
                                                                                "width_max": "160"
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
                                                                                    "key": "underline",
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.0.2",
                                                            "type": "widget",
                                                            "attributes": {
                                                                "x": "191",
                                                                "y": "2",
                                                                "width": "33",
                                                                "height": "34",
                                                                "params": "1049616",
                                                                "style": "100",
                                                                "name": "heart_head"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "widget_type",
                                                                    "value": "avatar_image",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "avatar_image:only_head",
                                                                    "value": "true",
                                                                    "type": "Boolean"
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.0.3",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "31",
                                                                "y": "33",
                                                                "width": "210",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "heart_txt",
                                                                "caption": "%24%7Bextendedprofile.no.friends.in.this.category%7D"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "text_color",
                                                                    "value": "0x7f7f7f",
                                                                    "type": "hex"
                                                                },
                                                                {
                                                                    "key": "mouse_wheel_enabled",
                                                                    "value": "false",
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
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.0.2.2.1",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "47",
                                                        "width": "227",
                                                        "height": "47",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "relationship_smile"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.0.2.2.1.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "15",
                                                                "width": "16",
                                                                "height": "14",
                                                                "params": "16",
                                                                "style": "100"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:NewExtendedProfileView:1",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.1.1",
                                                            "type": "border",
                                                            "attributes": {
                                                                "x": "23",
                                                                "y": "11",
                                                                "width": "202",
                                                                "height": "22",
                                                                "params": "16",
                                                                "style": "2"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.0.2.2.1.1.0",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "7",
                                                                        "y": "3",
                                                                        "width": "160",
                                                                        "height": "16",
                                                                        "params": "17",
                                                                        "style": "100",
                                                                        "name": "smile_friend_name_link_region",
                                                                        "caption": "%24%7Bextended.profile.relationship.add.friends%7D",
                                                                        "treshold": "0",
                                                                        "width_max": "160"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.0.0.2.2.1.1.0.0",
                                                                            "type": "text",
                                                                            "attributes": {
                                                                                "x": "0",
                                                                                "y": "0",
                                                                                "width": "151",
                                                                                "height": "16",
                                                                                "params": "16",
                                                                                "style": "100",
                                                                                "name": "smile_friend_name_link_text",
                                                                                "caption": "%24%7Bextendedprofile.add.friends%7D",
                                                                                "width_max": "160"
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
                                                                                    "key": "underline",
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.1.2",
                                                            "type": "widget",
                                                            "attributes": {
                                                                "x": "191",
                                                                "y": "2",
                                                                "width": "33",
                                                                "height": "34",
                                                                "params": "1049616",
                                                                "style": "100",
                                                                "name": "smile_head"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "widget_type",
                                                                    "value": "avatar_image",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "avatar_image:only_head",
                                                                    "value": "true",
                                                                    "type": "Boolean"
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.1.3",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "31",
                                                                "y": "33",
                                                                "width": "210",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "smile_txt",
                                                                "caption": "%24%7Bextendedprofile.no.friends.in.this.category%7D"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "text_color",
                                                                    "value": "0x7f7f7f",
                                                                    "type": "hex"
                                                                },
                                                                {
                                                                    "key": "mouse_wheel_enabled",
                                                                    "value": "false",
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
                                                        }
                                                    ]
                                                },
                                                {
                                                    "id": "0.0.0.2.2.2",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "94",
                                                        "width": "227",
                                                        "height": "47",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "relationship_bobba"
                                                    },
                                                    "variables": [],
                                                    "children": [
                                                        {
                                                            "id": "0.0.0.2.2.2.0",
                                                            "type": "static_bitmap",
                                                            "attributes": {
                                                                "x": "3",
                                                                "y": "15",
                                                                "width": "16",
                                                                "height": "14",
                                                                "params": "16",
                                                                "style": "100"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "asset_uri",
                                                                    "value": "clove-export:NewExtendedProfileView:2",
                                                                    "type": "String"
                                                                }
                                                            ],
                                                            "children": []
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.2.1",
                                                            "type": "border",
                                                            "attributes": {
                                                                "x": "23",
                                                                "y": "11",
                                                                "width": "202",
                                                                "height": "22",
                                                                "params": "16",
                                                                "style": "2"
                                                            },
                                                            "variables": [],
                                                            "children": [
                                                                {
                                                                    "id": "0.0.0.2.2.2.1.0",
                                                                    "type": "region",
                                                                    "attributes": {
                                                                        "x": "7",
                                                                        "y": "3",
                                                                        "width": "160",
                                                                        "height": "16",
                                                                        "params": "17",
                                                                        "style": "100",
                                                                        "name": "bobba_friend_name_link_region",
                                                                        "caption": "%24%7Bextended.profile.relationship.add.friends%7D",
                                                                        "treshold": "0",
                                                                        "width_max": "160"
                                                                    },
                                                                    "variables": [],
                                                                    "children": [
                                                                        {
                                                                            "id": "0.0.0.2.2.2.1.0.0",
                                                                            "type": "text",
                                                                            "attributes": {
                                                                                "x": "0",
                                                                                "y": "0",
                                                                                "width": "151",
                                                                                "height": "16",
                                                                                "params": "16",
                                                                                "style": "100",
                                                                                "name": "bobba_friend_name_link_text",
                                                                                "caption": "%24%7Bextendedprofile.add.friends%7D",
                                                                                "width_max": "160"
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
                                                                                    "key": "underline",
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.2.2",
                                                            "type": "widget",
                                                            "attributes": {
                                                                "x": "191",
                                                                "y": "2",
                                                                "width": "33",
                                                                "height": "34",
                                                                "params": "1049616",
                                                                "style": "100",
                                                                "name": "bobba_head"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "widget_type",
                                                                    "value": "avatar_image",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "avatar_image:only_head",
                                                                    "value": "true",
                                                                    "type": "Boolean"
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
                                                        },
                                                        {
                                                            "id": "0.0.0.2.2.2.3",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "31",
                                                                "y": "33",
                                                                "width": "210",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "bobba_txt",
                                                                "caption": "%24%7Bextendedprofile.no.friends.in.this.category%7D"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "text_color",
                                                                    "value": "0x7f7f7f",
                                                                    "type": "hex"
                                                                },
                                                                {
                                                                    "key": "mouse_wheel_enabled",
                                                                    "value": "false",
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "id": "0.0.1",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "213",
                                "width": "512",
                                "height": "1",
                                "params": "16",
                                "style": "8",
                                "name": "spacer",
                                "color": "0xffffafafaf",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.2",
                            "type": "itemlist_horizontal",
                            "attributes": {
                                "x": "0",
                                "y": "220",
                                "width": "500",
                                "height": "27",
                                "params": "16",
                                "style": "100",
                                "name": "middle",
                                "width_min": "495"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.2.0",
                                    "type": "container",
                                    "attributes": {
                                        "x": "0",
                                        "y": "-6",
                                        "width": "1",
                                        "height": "39",
                                        "params": "0",
                                        "style": "3",
                                        "name": "spacer",
                                        "color": "0xffffafafaf",
                                        "background": "true"
                                    },
                                    "variables": [],
                                    "children": []
                                },
                                {
                                    "id": "0.0.2.1",
                                    "type": "region",
                                    "attributes": {
                                        "x": "1",
                                        "y": "0",
                                        "width": "166",
                                        "height": "30",
                                        "params": "16401",
                                        "style": "100",
                                        "name": "rooms_button",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.1.0",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "2",
                                                "y": "0",
                                                "width": "162",
                                                "height": "30",
                                                "params": "786448",
                                                "style": "3",
                                                "height_min": "30",
                                                "height_max": "30"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "6",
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
                                                    "id": "0.0.2.1.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "32",
                                                        "height": "28",
                                                        "params": "16",
                                                        "style": "100"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:NewExtendedProfileView:3",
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
                                                    "id": "0.0.2.1.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "38",
                                                        "y": "5",
                                                        "width": "124",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "rooms_link_text",
                                                        "caption": "%24%7Bextendedprofile.rooms%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "text_style",
                                                            "value": "il_link_strong",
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
                                        },
                                        {
                                            "id": "0.0.2.1.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "165",
                                                "y": "-6",
                                                "width": "1",
                                                "height": "39",
                                                "params": "0",
                                                "style": "3",
                                                "name": "spacer",
                                                "color": "0xffffafafaf",
                                                "background": "true"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.2",
                                    "type": "region",
                                    "attributes": {
                                        "x": "167",
                                        "y": "0",
                                        "width": "166",
                                        "height": "32",
                                        "params": "17",
                                        "style": "3",
                                        "name": "badgeCountRegion",
                                        "treshold": "0"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.2.0",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "17",
                                                "y": "0",
                                                "width": "127",
                                                "height": "30",
                                                "params": "786448",
                                                "style": "3"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "6",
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
                                                    "id": "0.0.2.2.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "25",
                                                        "height": "25",
                                                        "params": "16",
                                                        "style": "3"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:NewExtendedProfileView:4",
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
                                                            "key": "fit_size_to_contents",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        }
                                                    ],
                                                    "children": []
                                                },
                                                {
                                                    "id": "0.0.2.2.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "31",
                                                        "y": "5",
                                                        "width": "42",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "badgeCountLabel",
                                                        "caption": "%24%7Binventory.badges%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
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
                                                            "key": "bold",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "underline",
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
                                                    "id": "0.0.2.2.0.2",
                                                    "type": "itemlist_horizontal",
                                                    "attributes": {
                                                        "x": "79",
                                                        "y": "0",
                                                        "width": "48",
                                                        "height": "30",
                                                        "params": "16",
                                                        "style": "3"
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
                                                            "id": "0.0.2.2.0.2.0",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "0",
                                                                "y": "5",
                                                                "width": "10",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "badgeCount",
                                                                "caption": "0"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "font_size",
                                                                    "value": "11",
                                                                    "type": "uint"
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
                                                            "id": "0.0.2.2.0.2.1",
                                                            "type": "text",
                                                            "attributes": {
                                                                "x": "12",
                                                                "y": "5",
                                                                "width": "36",
                                                                "height": "16",
                                                                "params": "16",
                                                                "style": "100",
                                                                "name": "badgeRank",
                                                                "caption": "%28%23123%29"
                                                            },
                                                            "variables": [
                                                                {
                                                                    "key": "auto_size",
                                                                    "value": "left",
                                                                    "type": "String"
                                                                },
                                                                {
                                                                    "key": "font_size",
                                                                    "value": "11",
                                                                    "type": "uint"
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
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.2.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "165",
                                                "y": "-6",
                                                "width": "1",
                                                "height": "39",
                                                "params": "0",
                                                "style": "3",
                                                "name": "spacer",
                                                "color": "0xffffafafaf",
                                                "background": "true"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.2.3",
                                    "type": "region",
                                    "attributes": {
                                        "x": "333",
                                        "y": "0",
                                        "width": "167",
                                        "height": "30",
                                        "params": "17",
                                        "style": "3",
                                        "name": "levelRegion"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.2.3.0",
                                            "type": "itemlist_horizontal",
                                            "attributes": {
                                                "x": "19",
                                                "y": "0",
                                                "width": "123",
                                                "height": "30",
                                                "params": "786448",
                                                "style": "3"
                                            },
                                            "variables": [
                                                {
                                                    "key": "spacing",
                                                    "value": "6",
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
                                                    "id": "0.0.2.3.0.0",
                                                    "type": "static_bitmap",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "29",
                                                        "height": "28",
                                                        "params": "16",
                                                        "style": "3"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "asset_uri",
                                                            "value": "clove-export:NewExtendedProfileView:5",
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
                                                    "id": "0.0.2.3.0.1",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "35",
                                                        "y": "5",
                                                        "width": "72",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "levelLabel",
                                                        "caption": "%24%7Bgeneric.level%7D"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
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
                                                            "key": "bold",
                                                            "value": "true",
                                                            "type": "Boolean"
                                                        },
                                                        {
                                                            "key": "underline",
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
                                                    "id": "0.0.2.3.0.2",
                                                    "type": "text",
                                                    "attributes": {
                                                        "x": "113",
                                                        "y": "5",
                                                        "width": "10",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "levelValue",
                                                        "caption": "0"
                                                    },
                                                    "variables": [
                                                        {
                                                            "key": "auto_size",
                                                            "value": "left",
                                                            "type": "String"
                                                        },
                                                        {
                                                            "key": "font_size",
                                                            "value": "11",
                                                            "type": "uint"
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
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.2.3.1",
                                            "type": "container",
                                            "attributes": {
                                                "x": "166",
                                                "y": "-6",
                                                "width": "1",
                                                "height": "39",
                                                "params": "0",
                                                "style": "3",
                                                "name": "spacer",
                                                "color": "0xffffafafaf",
                                                "background": "true"
                                            },
                                            "variables": [],
                                            "children": []
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "id": "0.0.3",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "253",
                                "width": "512",
                                "height": "1",
                                "params": "16",
                                "style": "8",
                                "name": "spacer",
                                "color": "0xffffafafaf",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.0.4",
                            "type": "container",
                            "attributes": {
                                "x": "0",
                                "y": "260",
                                "width": "500",
                                "height": "236",
                                "params": "16",
                                "style": "3",
                                "name": "bottom_container"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.0.4.0",
                                    "type": "itemlist_horizontal",
                                    "attributes": {
                                        "x": "0",
                                        "y": "0",
                                        "width": "500",
                                        "height": "236",
                                        "params": "16",
                                        "style": "100",
                                        "name": "bottom"
                                    },
                                    "variables": [
                                        {
                                            "key": "spacing",
                                            "value": "6",
                                            "type": "int"
                                        }
                                    ],
                                    "children": [
                                        {
                                            "id": "0.0.4.0.0",
                                            "type": "container",
                                            "attributes": {
                                                "x": "0",
                                                "y": "5",
                                                "width": "83",
                                                "height": "227",
                                                "params": "16",
                                                "style": "100",
                                                "name": "all_groups"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.4.0.0.0",
                                                    "type": "formatted_text",
                                                    "attributes": {
                                                        "x": "0",
                                                        "y": "0",
                                                        "width": "159",
                                                        "height": "16",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "total_group_count",
                                                        "caption": "%24%7Bextendedprofile.groups.count%7D"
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
                                                    "id": "0.0.4.0.0.1",
                                                    "type": "scrollable_itemlist_vertical",
                                                    "attributes": {
                                                        "x": "3",
                                                        "y": "27",
                                                        "width": "74",
                                                        "height": "195",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "groups_list"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        },
                                        {
                                            "id": "0.0.4.0.1",
                                            "type": "border",
                                            "attributes": {
                                                "x": "89",
                                                "y": "5",
                                                "width": "410",
                                                "height": "224",
                                                "params": "16",
                                                "style": "2",
                                                "name": "group_details",
                                                "color": "0x0afafaf"
                                            },
                                            "variables": [],
                                            "children": [
                                                {
                                                    "id": "0.0.4.0.1.0",
                                                    "type": "container",
                                                    "attributes": {
                                                        "x": "33",
                                                        "y": "5",
                                                        "width": "343",
                                                        "height": "214",
                                                        "params": "16",
                                                        "style": "100",
                                                        "name": "group_cont"
                                                    },
                                                    "variables": [],
                                                    "children": []
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    "id": "0.0.4.1",
                                    "type": "border",
                                    "attributes": {
                                        "x": "0",
                                        "y": "5",
                                        "width": "498",
                                        "height": "226",
                                        "params": "0",
                                        "style": "3",
                                        "name": "full_profile_hidden",
                                        "color": "0x0cccccc"
                                    },
                                    "variables": [],
                                    "children": [
                                        {
                                            "id": "0.0.4.1.0",
                                            "type": "text",
                                            "attributes": {
                                                "x": "131",
                                                "y": "104",
                                                "width": "215",
                                                "height": "17",
                                                "params": "786448",
                                                "style": "3",
                                                "caption": "%24%7Bprofile.full_profile_hidden%7D"
                                            },
                                            "variables": [
                                                {
                                                    "key": "auto_size",
                                                    "value": "left",
                                                    "type": "String"
                                                },
                                                {
                                                    "key": "text_color",
                                                    "value": "0x555555",
                                                    "type": "hex"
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
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "0.1",
                    "type": "container_button",
                    "attributes": {
                        "x": "481",
                        "y": "4",
                        "width": "24",
                        "height": "24",
                        "params": "1",
                        "style": "7",
                        "dynamic_style": "button",
                        "name": "block_button"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.1.0",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "4",
                                "y": "4",
                                "width": "16",
                                "height": "16",
                                "params": "16",
                                "style": "3",
                                "tags": "%23icon"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewExtendedProfileView:6",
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
                    "id": "0.2",
                    "type": "container",
                    "attributes": {
                        "x": "-2",
                        "y": "-3",
                        "width": "519",
                        "height": "503",
                        "params": "9",
                        "style": "3",
                        "name": "blocked_container",
                        "visible": "false"
                    },
                    "variables": [],
                    "children": [
                        {
                            "id": "0.2.0",
                            "type": "background",
                            "attributes": {
                                "x": "0",
                                "y": "0",
                                "width": "519",
                                "height": "497",
                                "params": "24",
                                "style": "3",
                                "name": "blocked_bg",
                                "color": "0xcccc898985",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.1",
                            "type": "background",
                            "attributes": {
                                "x": "1",
                                "y": "497",
                                "width": "517",
                                "height": "2",
                                "params": "24",
                                "style": "3",
                                "name": "blocked_bg",
                                "color": "0xcccc898985",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.2",
                            "type": "background",
                            "attributes": {
                                "x": "2",
                                "y": "499",
                                "width": "515",
                                "height": "1",
                                "params": "24",
                                "style": "3",
                                "name": "blocked_bg",
                                "color": "0xcccc898985",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.3",
                            "type": "background",
                            "attributes": {
                                "x": "3",
                                "y": "500",
                                "width": "513",
                                "height": "1",
                                "params": "24",
                                "style": "3",
                                "name": "blocked_bg",
                                "color": "0xcccc898985",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.4",
                            "type": "background",
                            "attributes": {
                                "x": "5",
                                "y": "501",
                                "width": "509",
                                "height": "1",
                                "params": "24",
                                "style": "3",
                                "name": "blocked_bg",
                                "color": "0xcccc898985",
                                "background": "true"
                            },
                            "variables": [],
                            "children": []
                        },
                        {
                            "id": "0.2.5",
                            "type": "border",
                            "attributes": {
                                "x": "44",
                                "y": "195",
                                "width": "250",
                                "height": "100",
                                "params": "3145744",
                                "style": "2",
                                "color": "0x0e9e9e1"
                            },
                            "variables": [],
                            "children": [
                                {
                                    "id": "0.2.5.0",
                                    "type": "html",
                                    "attributes": {
                                        "x": "13",
                                        "y": "14",
                                        "width": "218",
                                        "height": "71",
                                        "params": "8388609",
                                        "style": "3",
                                        "name": "blocked_html",
                                        "caption": "%24%7Bextendedprofile.blocked%7D",
                                        "width_min": "218",
                                        "width_max": "218"
                                    },
                                    "variables": [
                                        {
                                            "key": "auto_size",
                                            "value": "left",
                                            "type": "String"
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
                                        },
                                        {
                                            "key": "editable",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "selectable",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "editable",
                                            "value": "false",
                                            "type": "Boolean"
                                        },
                                        {
                                            "key": "selectable",
                                            "value": "false",
                                            "type": "Boolean"
                                        }
                                    ],
                                    "children": []
                                }
                            ]
                        },
                        {
                            "id": "0.2.6",
                            "type": "static_bitmap",
                            "attributes": {
                                "x": "312",
                                "y": "146",
                                "width": "148",
                                "height": "192",
                                "params": "16",
                                "style": "3",
                                "name": "frank_stop"
                            },
                            "variables": [
                                {
                                    "key": "asset_uri",
                                    "value": "clove-export:NewExtendedProfileView:7",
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
                                    "value": "2",
                                    "type": "Number"
                                },
                                {
                                    "key": "zoom_y",
                                    "value": "2",
                                    "type": "Number"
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
                }
            ]
        }
    ]
};

const registryExtension: SkinRegistryExtension = {
    "assets": {
        "clove-export:NewExtendedProfileView:0": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAACJRm//g8//OjoAAAC/YpuvIkD/aWmrlxrDAAAAAnRSTlMAZtJCCVUAAABcSURBVHheNc2xCYAwFEXRJy6gjQN8sBcFJ3gQ6xBNK0KcIMEFHNz8BG91ugu0iwZgvbUpI+xhL/B05lC4Lb4VJBWzJ43NuMbIJGeG+MdWjEkqxP6QgqEsOqDpNXyRpxk/7shycgAAAABJRU5ErkJggg==",
        "clove-export:NewExtendedProfileView:1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAG1BMVEX///8AAAAAAACJfgD/6gD//Mv/8RS/rwC7pRufXrniAAAAAnRSTlMAZtJCCVUAAABeSURBVHheJc2xCoAgFEbhP+gBamq/YjrnCwQF7YLQLCSOUUN7g8+d93ambztAu3IAtoebGURGcIXgBTrvhxFEL1jGkoqquK0OVp2MSFkwlfQ6hiNSP2qMQRYd0PQcPhPaG6PQI69nAAAAAElFTkSuQmCC",
        "clove-export:NewExtendedProfileView:2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAOBAMAAADUAYG5AAAAFVBMVEX///8AAAAAAAAAAACJiYn///+/v7+grqRDAAAAA3RSTlMAZgDJ0Qj/AAAAU0lEQVR4XlXKsQ2AMAwF0d/QQ0MNM9jJAmQApGBqJEP2HwH/UHHVKw4YjAE4G9sJkdzhZrUjxZI7pCbiIDRwJ3tMr8Dm7uWHIqIfImJubATWiS0vPh8cTSsEjw4AAAAASUVORK5CYII=",
        "clove-export:NewExtendedProfileView:3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAMAAACsjQ8GAAAA4VBMVEXp6eEAAABZIzjZonbYo3eUgE6OUm15RxvKzTHEsYGDnq+9hJ1jfI+ZaAVfTx95SRu9hZ1fUB/x0n7YondtGSnIzDDSkJuEnq+9hZ52chLI2uWuXSqZZwXEsoJ2cRLMTF7J3OWOU27/x0+ZaAR3PlU8UWBsGCjEsYLNTWDIckFje41+azp9azp4Plfxz36UgE/a24zZ2ozSkJyEoLCWsePa2YyPU25tGCl2chGVgU91cRHy0n7JzDGYZwSUf085THJfUB53PlZ+bDo6TXN+azvMTF9ZIjhtGSp4P1hkfI95RxkDI2n3AAAAAXRSTlMAQObYZgAAAWlJREFUeF590eWO6zAQgNE1hJkZiswMy3zv+z/QjqtGVTfSzr/oOx5Lzt2vQejms57L8g+CUFx2OnFckfppyPIQSLWlfnoly0O1TlgOzbgjB4G8GqoqkLKXAblmxcRYUQI5YBtgpMzSJelCEDIh8y9AQll+e/qnZpC5V12XeowgJcR4y/PtSRt/KuZ6LfUs/cBx49HYepYyBADzjQa/bU8mQEyHShY3e+QO49EICAMhbvANtgGGUEMgZMbN2AYYvQfAxDyM2/2eUMiDRBCIw3HR8b0CCma5KIgDeTBIksT4T6jn5XsA0nmDu+vDEAMyA4xQUfTEfW4xoHShFv2+I1yB4IiieC96UQbA993dBxh6BtrDBUDPo8WGPQTyl65b9InAcrOZtgAQuCCaz6u3BPLVpYbWap6nlRokPy4u+UKWPoHT1Wh0s6j9T9uuNqSaPa3yLZlqGlygnU7XXCPpg32Ta2RqQ/5ravkH/WAurCW+1+QAAAAASUVORK5CYII=",
        "clove-export:NewExtendedProfileView:4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAMAAADzN3VRAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAABdUExURQAAAPfERf77a//1Kf/mGf/SCv2yAfKPAf////u/B/X3+PaoBO7x8tne4uHm6dri5cfR1c7X29bd4eWEAaGutvm1BbfGzmZucu+0Q6VGAMpkANp3AYEvANNzAAAAACfs3O0AAAAfdFJOU////////////////////////////////////////wDNGXYQAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQBQYWludC5ORVQgNS4xLjExiggWzgAAALhlWElmSUkqAAgAAAAFABoBBQABAAAASgAAABsBBQABAAAAUgAAACgBAwABAAAAAgAAADEBAgARAAAAWgAAAGmHBAABAAAAbAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAAAwAAkAcABAAAADAyMzABoAMAAQAAAAEAAAAFoAQAAQAAAJYAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAABjXUc7KPcjsAAAErSURBVChTdZLZcsMgDEVvtAAqCcFBZG36/5/ZgWx+aDVjI3RspCuBn48BWO9W7mazWW9XLhH9R/hvAmJeo7cHIQ1K8gm8VqIQEcMn1WMFVENEQgyqz9oxVMBERJG+ElREbIR+gJzNWDTYJBZU2CxnAJmIdHyWttttGgcoEU2iYoaU0q6UskspwUw0j/OyqmFf63I4HJZa9zDVjFEbMlmD17osS62OZpRH+KGlT1Qn6A9N84nUO46THNE7xQcBHMwBXv3k1RGY4VOPe8GZGvZ7YLwanVHcAXgq6EQNuFwvQCPqKGn+5QVdiFqLIbZGJB3FR9XwE7oEYRrGEqTjNMloaWdllmHMyn1eldnxkUdv18v35XrTkec9H8QY76P1AO4xTjlPMgfyHOXL/wUUkiPOLuaTjQAAAABJRU5ErkJggg==",
        "clove-export:NewExtendedProfileView:5": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAQCAYAAADqDXTRAAABRElEQVQ4jb3VO04DMRAG4N9eXgUNpOQGKVKSO3AFojSUSNyIJgocgUOkDFLaVOl4FQgRRHbQODuLPZ5lpUXKL02kjLX+ZGc1cUSE+XxGADAYnDtEmU5vQ380ukr64/Fl6E8md0mf45wLa0SUrUk8g77nwSU4KrAYFuASXEC6AbgET8AHgEtwE+WPg8KH0nDv6DCUhvsnp6EsuH+2rb9gH3+xYME1LLgFC94Ee90QWEfgbPMOcNj9a1NmMOf5c530GeYsXl9MOKyt2uH6SAxrXGCNCxzjDNdrqxTX8J7ezIKtU8e4RmMc0cu1qOAM7Rp95RYuyd+Yjvl+Om5+cFnVxXZoZCeljf1c+WFfSismuf6dUvVO/8X2799tDCkIuV4N0ltpgvS4bgTrOdwCwvpNGdSDX0A9+DNQxwAzdBcgZ/d/bQB+ANOB4k0BwEamAAAAAElFTkSuQmCC",
        "clove-export:NewExtendedProfileView:6": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAMUExURQAAANIUFP8zMwAAAISj5/AAAAAEdFJOU////wBAKqn0AAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAUUlEQVQoU2WPWw4AQQQEafe/86aaTGz4mKFojygsbO06TElKo6jqsBGAOFH4B0zKmbA+8xFKJUMTfJ7ObTBkgdEbrI6G1L2ptLuLndXvcf/zP9FQAYkyt1sJAAAAAElFTkSuQmCC",
        "clove-export:NewExtendedProfileView:7": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABgCAYAAAC65+QhAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAGHaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8P3hwYWNrZXQgYmVnaW49J++7vycgaWQ9J1c1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCc/Pg0KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyI+PHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj48cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0idXVpZDpmYWY1YmRkNS1iYTNkLTExZGEtYWQzMS1kMzNkNzUxODJmMWIiIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIj48dGlmZjpPcmllbnRhdGlvbj4xPC90aWZmOk9yaWVudGF0aW9uPjwvcmRmOkRlc2NyaXB0aW9uPjwvcmRmOlJERj48L3g6eG1wbWV0YT4NCjw/eHBhY2tldCBlbmQ9J3cnPz4slJgLAAALh0lEQVR4Xu2cX2hb1x3Hv2oqNxHprEZqMKpsrfXD6FPU2Q6j8YOHF7PWzDS4gbAHt+yPEHlJWRsvwk1DWINN0rD5xQhtLZvagSFRUwZuabIwP6RQYjl12GhgxB2ObM8rFbHHYhq729mD7+/knHPP1f0jy9UN/cBBuuffvfej3zn36F7ZwDd8w2YSUDMqwNQMB7jpv65xeiLslprjgJaNF6f7qGucnIQnScT9IsvuBCRJzcz56CsF7nV9P8iqdPAmSeLJ26HW97ssqwOvShKhtvOzLN1Bu5JEw9Gqjtq+RrKczwke9602ciRJlGP1Xq1fA1lczlgiIZdY8Nndu3hjaYk2Xe1frOxIEjyIgqa/KmQxAHilqYlnPPHQQ2K5JZ/dvcvfuxX2gJoBzUlRHonwgiiyCtgrTU2SJK8I/Tg6KK2oOoX1hsNqXtUYfdrK8ouomkginMjyi6ivHdeixHnG6v0mU9NoIuyiSnvVs5rMnUJt1aug2K+Lq54k6snt26VCQriKabG6ANz48kv+fmJ5GVbHVDNRYv3NFAVFFglixZRQw0ygPQcowkRJ+DpEqVQpClay3lha4oJIhBVivVeamlxJwlaIEvvZTFETy8tgxRQXlEpVjqhcbqMetdH1V+l4aipK18dmiBIl2QlSyeVyWll2olxf9ZyiSqqSgHEimFheRmk0jkB7Dm1tbWo9PPvMM1JSaWtrQ6A9h9JonOTYSoJVRKHKqFLbQdOfy4gCXbpLo3E0H5mXJLW1tXEpzx04cK8FgPcuXAAAvP/BB5ienub509PTvC+DiseiFlYtS60PTT8eJAEA00k6/uqrgCCITWV5GQAEOtKAIOxXr7/OyxRZFY9HV+hZlloPmvbVSqITJqwEqajCiOcOHHAky6rAVpYT1HYeJYGGXU93Fy5enpQLbASpkDBC16fuGK0m84BxUoBmAemETZQEanfx8iR6uruQGxkEPEiC0CY3MihJyo0M8n69wG4JyQ1iO4qIKmBsKssAsNzIIKNtyhMT5duVq30BYD3dXZbHahVRhCmynCaiykjiTN+YU7OkYXTnzh0M//RpKc+unKC+jejSHqs2U4M0ZzllsyQZsNzIIM5fuoqLlyf5EKITv3PnDgAg9OnbUiOr8kBHGj3dXXh+/16kjp2G3XHaRRQRaDFO3E2y27lLAsYJbSqpY6dpbtIOOcKpKBgnLSYUi0WMj49blW+mJM7z+/eip7tLihSKFh26cjGaAOD8pau2styIqhvEy3no07elpGJVLvZx8fIkDT9LfCmqp7tLzeJYTeYqSh+2o8B3oqw++UBHGoGONHIjg9r3Oqz60mFp0AGsWCzi5s2bOHToEKrsyymMFom5kUGkjp0Gm8pyKZVQ6zq50on4LqJobtFFw/lLV7VJRde2lrBiscjGx8ctV7ObCF9Zv3fhgrTKNtZX4qralHq6u0yrcErBQIDeV8Rx6GnYiqHHAPl+93sXLpjuOdFwLOYzUj7RPjBs+vI7/7sOxH82pbvnrj0PbaYDdJ+A175UeN+6JyviQwRaqcMYksV8Bm1Pyr9smb4xx0XBWIeljp3GSz/8Fn79+iGpLu71bzoXU4YDmPj1Qf0qYeClXwBgOjnzH70PAIjvexYwTiabzSKdlq9mlUSplEbj0jb1jQqy3MLYVJYV8xkGgBXzGf6N3Oobu9NUGo3zV1ZMsdJoXHov1s1mszx9pzXBj0eXivkMezz+KHuuu0Paj9W+WDFF5Rwv1ngHw8PDyGQypk8y0JFGubxRLRIJoDQaR3zfs5j/6H3L1+Yj89I9bLGNmAcAzUfmUS6X+f6e3vtd/PHEj/m2jvaBYRQKBfT39/P9WO0Pxj48+uFIkfPaa6/xT03ML5cZK5cZA8CGYjHbJH7SavRYbZfLZZ7Ecl0S61H78LZt2v6FxPG8jqJ7ODt27FCLPCPOE9DMI+pDy0gkwt+Xy2UeZfRTRcoTo09k38MPS9u0P3W/8Coq0JFG+8AwhofNk6SOz9fXbV97w2F+RVOFidsvRKN82KhEIhEuaSyRkERSOQ23gWgUABDets20Px2eRLGpLNhUFpmMvG6ZvjHHI21y8l1MTr7Ly3RyxNdYMIjecFgrTH2qK3Lu3DlAkbQ3GsXeaFQrC0ZkNjc0AAD6HnkET+z7AyDsTyfOy2TF2FSWX3bHx8dpwSlRKBQAAP39/fj5o4+qxZYsGuJgPMEVBUUffBDxhgaU1taQ/+ILaTKmiVr8hfDhuTmeD+Hh6VAshseCQSysr2NmdRXJUAiltTU0C317dGOCAWDDw8OVvsKoE6Or1BsOm9IL0SgbisXYQDTKIEzChUKBlctlVigUGAB20OhDzaf6Y4kEG0skpL7poiJM7BKehh7Z3r9/v5ovEqgmTSwv898GEHFjuJS/+gqFQoHPVRQxXV0bq+/vG1FF2+KSYCgW4/3h3u8ObPEqaivgwojS2hpmVleRn53lEkTsJnMAeCwYBAAsCENcRDc/oc5FmWhuaMBP3nwTAPDWW2/hzJkzPKpEKXuNKxrJsoomHbTgVKlGVKC9vb2Wdw4IHlUzq6vo7+9HJBLB0aNHcfToUaniQWkL+Muc+VmgHbWKKJpTtoRkKITSaFxKQ7EYj6qNhQJwdeOqhXOaK50dtYioLWdmdRXNR+alNLO6KtWhKPISTagQUVsWDVXCesNhJEMhQJiQiYX1dZxaXOTRc1ATTWo7WkPRWo36Tv/yAVqbSW58F1E6VHE6nNRBhYjylSj61HWoc5UaTU65b+YoK6iM5BjDxxWPBYP3f0TRT6pFWDGFU4uLUp4d931E0V2HoVgMpxYXpW2nLKyv338R9YkijSKKIkjdhqYN8bfGRrwTDOKdYBDf7v9QLQZ8Ior/1QJF1OG5OTylDEM1gtRtAHgqFMJhzfoqk8ng2rVrPOnwgyhOMhTCqcVF7V+lqxGkbhNjiYRWlh2+EkWSJlZWpPwF4VYyRdBQLKa9MzqxsoKxREISmE6nEYlEeNLhh5U5H3q9jY2YWFlBMhSSFpATKyv8b2TEZQFt94bD6G1slOonQyG+Mv/Hn3/DywDg8R+8BNWNbyIqGQrxE4QRRQvr6zy6REkklhagMOTQPajexkZ+C5gw5OCvfy/xPBFfRRSdmLhMyJ7cCdx7YClN3jS8SFb6xH94mRhRfxp7GX2Hz/JXnRdTRh3CvxCTIJIDC0EqqjAo0kRZVk60mXWE9AeNJOh7L3/O817cvXE3U52zxDmJhtzvP9+4TwUAH5/dDQjChFvOWifazDqCi8qe3MkFkRxo7gp88u8v8dvb/zJN4FDuk5O0j8/uVmVpnfhiMs+e3InmI/NI7gxJEaRKskNs8+LuKJI7Q2g+Mi8NZSvqXhRJgnG1giaK3ELtqT8nsupeFK2DAOBHv/ivWlwV1F9vOGx7W6beRQUgTLRW3+y9Qv3ZTeTwgSiIT3qs7hV5ReiP78MKP4ji1CqinOArUTWMKFt8JcpNBDjBTX++EuUmApzgpj9fiXITAU5w05+vRLmJACe46c9XouwiYGF9Hbt3bAMAbP/fNsvfQBF2/fmNNiOZfr64icn8b4MUKi6y6gDxBIoDAwNobW0VsvScOHECJ0+eVLNNzM7OIp/PA0C7kXXv3wEpbMRp/SLejUvt2bMHu3btQmdnJ/r6+tDQ0GB6bWlpQT6fx/Hjx9HS0mIqp9dbt27h9u3buH79OgDQn2z9U9ifRD3PUabhIEbTzMwMksmk9KqjUj1NdJr2SdSzKBOzs7Po7Ozk23TSVpIIXb3Ozk7Mzs4KtSpTz0NPvQmeu379eqq1tRV9fX1oamoypaWlJVy5cgWTk5NobW1FS0sLksmkqV5TUxPOnz+P0dFRCPMToR1+fprMiaKaoaHdRT0Ry8ncj6JqiW9FYQtlWUqCT0QRtRJWURDhJ1HEZglzJIjwoygVp+JcifkGj/wfAmZiHdJV7v8AAAAASUVORK5CYII="
    },
    "skins": {}
};

setSkinRegistryExtension("NewExtendedProfileView", registryExtension);

const localizeCaption = (caption: string) => caption.replace(/\$\{([^}]+)\}/g, (_match, key: string) => LocalizeText(key));

export const NewExtendedProfileView: FC<NewExtendedProfileViewProps> = props =>
{
    const { className = '', slots = {}, visibility = {}, captions = {}, itemListOrder = {}, initialActiveTabs = {}, resolveCaption = localizeCaption, onAction, onTabChange, onClose } = props;

    return <HabboLayoutView
        layout={ layout }
        className={ `generated-new-extended-profile-view ${ className }` }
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
