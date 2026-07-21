import { BotCommandConfigurationEvent, BotRemoveComposer, BotSkillSaveComposer, RequestBotCommandConfigurationComposer, RoomObjectCategory, RoomObjectType } from '@nitrots/nitro-renderer';
import { FC, useEffect, useState } from 'react';
import { AvatarInfoRentableBot, BotSkillsEnum, DispatchUiEvent, GetConfiguration, GetNitroInstance, RoomWidgetUpdateRentableBotChatEvent, SendMessageComposer } from '../../../../../api';
import { HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { useMessageEvent } from '../../../../../hooks';
import { ContextMenuView } from '../../context-menu/ContextMenuView';
import { AvatarMenuWidgetView } from '../layouts/AvatarMenuWidgetView';
import { NameConfigurationView } from '../layouts/NameConfigurationView';
import { XmlContextMenuView, xmlMenuListHeight, xmlMenuVisibility } from './XmlContextMenuView';

interface AvatarInfoWidgetRentableBotViewProps
{
    avatarInfo: AvatarInfoRentableBot;
    onClose: () => void;
}

const MODE_NORMAL = 0;
const MODE_CHANGE_NAME = 1;
const ACTIONS = [ 'open_profile', 'friend', 'trade', 'whisper', 'respect', 'replenish_respect', 'blow', 'perform', 'relationship', 'kick', 'mute', 'mute_2min', 'mute_5min', 'mute_10min', 'ban_with_duration', 'ban_hour', 'ban_day', 'perm_ban', 'give_rights', 'remove_rights', 'unignore', 'ignore', 'report', 'moderate', 'relationship_grid', 'no_relationship', 'actions', 'pass_handitem', 'change_bot_name', 'dress_up', 'setup_chat', 'random_walk', 'dance', 'pick', 'nux_proceed_1', 'nux_take_tour', 'nux_again', 'nux_restart', 'nux_next_day', 'link_template', 'ambassador', 'ambassador_alert', 'ambassador_kick', 'ambassador_mute_2min', 'ambassador_mute_10min', 'ambassador_mute_15min', 'ambassador_mute_60min', 'ambassador_mute_18hour', 'ambassador_mute_36hour', 'ambassador_mute_72hour', 'ambassador_unmute', 'donate_to_all', 'donate_to_user', 'wired_inspect' ] as const;

export const AvatarInfoWidgetRentableBotView: FC<AvatarInfoWidgetRentableBotViewProps> = props =>
{
    const { avatarInfo = null, onClose = null } = props;
    const [ mode, setMode ] = useState(MODE_NORMAL);
    const [ newName, setNewName ] = useState('');
    const requestConfiguration = (skillType: number) => SendMessageComposer(new RequestBotCommandConfigurationComposer(avatarInfo.webID, skillType));

    useMessageEvent<BotCommandConfigurationEvent>(BotCommandConfigurationEvent, event =>
    {
        const parser = event.getParser();

        if(parser.botId !== avatarInfo.webID) return;
        if(parser.commandId === BotSkillsEnum.CHANGE_BOT_NAME)
        {
            setNewName(parser.data);
            setMode(MODE_CHANGE_NAME);
            return;
        }
        if(parser.commandId !== BotSkillsEnum.SETUP_CHAT) return;

        const pieces = parser.data.split(parser.data.includes(';#;') ? ';#;' : ';');

        if(pieces.length !== 3 && pieces.length !== 4) return;

        DispatchUiEvent(new RoomWidgetUpdateRentableBotChatEvent(
            avatarInfo.roomIndex,
            RoomObjectCategory.UNIT,
            avatarInfo.webID,
            pieces[0],
            pieces[1].toLowerCase() === 'true' || pieces[1] === '1',
            parseInt(pieces[2]),
            pieces[3] ? pieces[3].toLowerCase() === 'true' || pieces[3] === '1' : false));
        onClose();
    });

    const processAction = (name: string) =>
    {
        let hideMenu = true;

        switch(name)
        {
            case 'change_bot_name': requestConfiguration(BotSkillsEnum.CHANGE_BOT_NAME); hideMenu = false; break;
            case 'setup_chat': requestConfiguration(BotSkillsEnum.SETUP_CHAT); hideMenu = false; break;
            case 'save_button': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.CHANGE_BOT_NAME, newName)); break;
            case 'cancel_button': break;
            case 'donate_to_all': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.DONATE_TO_ALL, '')); break;
            case 'donate_to_user': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.DONATE_TO_USER, '')); break;
            case 'dress_up': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.DRESS_UP, '')); break;
            case 'random_walk': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.RANDOM_WALK, '')); break;
            case 'dance': SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.DANCE, '')); break;
            case 'nux_take_tour': GetNitroInstance().createLinkEvent('help/tour'); SendMessageComposer(new BotSkillSaveComposer(avatarInfo.webID, BotSkillsEnum.NUX_TAKE_TOUR, '')); break;
            case 'pick': SendMessageComposer(new BotRemoveComposer(avatarInfo.webID)); break;
            default: hideMenu = false;
        }

        if(hideMenu) onClose();
    };

    useEffect(() => setMode(MODE_NORMAL), [ avatarInfo ]);

    if(mode === MODE_CHANGE_NAME)
    {
        return <ContextMenuView objectId={ avatarInfo.roomIndex } category={ RoomObjectCategory.UNIT } userType={ RoomObjectType.RENTABLE_BOT } classNames={ [ 'xml-context-menu' ] } onClose={ onClose }>
            <HabboLayoutRuntimeProvider controller={ {
                rootSize: { width: 209, height: 119 },
                geometryOverrides: { '0': { x: 0, y: 0 }},
                textColors: { cancel_button: 0x000000, save_button: 0xFFFFFF },
                appendedSlots: { name_input: <input autoFocus className="habbo-layout-input-overlay" value={ newName } maxLength={ GetConfiguration<number>('bot.name.max.length', 15) } onChange={ event => setNewName(event.target.value) } /> },
                resizable: false
            } }>
                <NameConfigurationView className="avatar-menu-xml-layout" captions={ { name_input: newName } } onAction={ processAction } onClose={ onClose } />
            </HabboLayoutRuntimeProvider>
        </ContextMenuView>;
    }

    const canControl = avatarInfo.amIOwner || avatarInfo.amIAnyRoomController;
    const visible = canControl ? [
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.DONATE_TO_ALL) ? [ 'donate_to_all' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.DONATE_TO_USER) ? [ 'donate_to_user' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.CHANGE_BOT_NAME) ? [ 'change_bot_name' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.DRESS_UP) ? [ 'dress_up' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.RANDOM_WALK) ? [ 'random_walk' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.SETUP_CHAT) ? [ 'setup_chat' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.DANCE) ? [ 'dance' ] : []),
        ...(avatarInfo.botSkills.includes(BotSkillsEnum.NUX_TAKE_TOUR) ? [ 'nux_take_tour' ] : []),
        ...(!avatarInfo.botSkills.includes(BotSkillsEnum.NO_PICK_UP) ? [ 'pick' ] : [])
    ] : [];

    return <XmlContextMenuView
        objectId={ avatarInfo.roomIndex }
        category={ RoomObjectCategory.UNIT }
        userType={ RoomObjectType.RENTABLE_BOT }
        width={ 151 }
        listHeight={ xmlMenuListHeight(...visible.map(() => 26)) }
        layout={ AvatarMenuWidgetView }
        visibility={ xmlMenuVisibility(ACTIONS, visible) }
        captions={ { name: avatarInfo.name } }
        onAction={ processAction }
        onClose={ onClose } />;
};
