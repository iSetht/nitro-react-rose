import { RoomControllerLevel, RoomObjectCategory, RoomObjectVariable, RoomUnitGiveHandItemComposer, SetRelationshipStatusComposer, TradingOpenComposer } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { AvatarInfoUser, CreateLinkEvent, DispatchUiEvent, GetOwnRoomObject, GetSessionDataManager, GetUserProfile, LocalizeText, MessengerFriend, ReportType, RoomWidgetUpdateChatInputContentEvent, SendMessageComposer } from '../../../../../api';
import { HabboBitmapView } from '../../../../../common/habbo';
import { useFriends, useHelp, useRoom, useSessionInfo } from '../../../../../hooks';
import { AvatarMenuWidgetView } from '../layouts/AvatarMenuWidgetView';
import { XmlContextMenuView, xmlMenuListHeight, xmlMenuVisibility } from './XmlContextMenuView';

interface AvatarInfoWidgetAvatarViewProps
{
    avatarInfo: AvatarInfoUser;
    onClose: () => void;
}

const MODE_ACTIONS = 1;
const MODE_MODERATE = 2;
const MODE_BAN = 4;
const MODE_MUTE = 5;
const MODE_RELATIONSHIP = 6;
const MODE_AMBASSADOR = 7;
const ACTIONS = [ 'open_profile', 'friend', 'trade', 'whisper', 'respect', 'replenish_respect', 'blow', 'perform', 'relationship', 'kick', 'mute', 'mute_2min', 'mute_5min', 'mute_10min', 'ban_with_duration', 'ban_hour', 'ban_day', 'perm_ban', 'give_rights', 'remove_rights', 'unignore', 'ignore', 'report', 'moderate', 'relationship_grid', 'no_relationship', 'actions', 'pass_handitem', 'change_bot_name', 'dress_up', 'setup_chat', 'random_walk', 'dance', 'pick', 'nux_proceed_1', 'nux_take_tour', 'nux_again', 'nux_restart', 'nux_next_day', 'link_template', 'ambassador', 'ambassador_alert', 'ambassador_kick', 'ambassador_mute_2min', 'ambassador_mute_10min', 'ambassador_mute_15min', 'ambassador_mute_60min', 'ambassador_mute_18hour', 'ambassador_mute_36hour', 'ambassador_mute_72hour', 'ambassador_unmute', 'donate_to_all', 'donate_to_user', 'wired_inspect' ] as const;

const relationshipAsset = (status: number) =>
{
    switch(status)
    {
        case MessengerFriend.RELATIONSHIP_HEART: return 'relationship_status_heart';
        case MessengerFriend.RELATIONSHIP_SMILE: return 'relationship_status_smile';
        case MessengerFriend.RELATIONSHIP_BOBBA: return 'relationship_status_bobba';
        default: return 'relationship_status_none';
    }
};

export const AvatarInfoWidgetAvatarView: FC<AvatarInfoWidgetAvatarViewProps> = props =>
{
    const { avatarInfo = null, onClose = null } = props;
    const [ mode, setMode ] = useState(MODE_ACTIONS);
    const { canRequestFriend = null, friends = [] } = useFriends();
    const { report = null } = useHelp();
    const { roomSession = null } = useRoom();
    const { userRespectRemaining = 0, respectUser = null } = useSessionInfo();
    const isShowGiveRights = useMemo(() => avatarInfo.amIOwner && avatarInfo.targetRoomControllerLevel < RoomControllerLevel.GUEST && !avatarInfo.isGuildRoom, [ avatarInfo ]);
    const isShowRemoveRights = useMemo(() => avatarInfo.amIOwner && avatarInfo.targetRoomControllerLevel === RoomControllerLevel.GUEST && !avatarInfo.isGuildRoom, [ avatarInfo ]);
    const moderateMenuHasContent = avatarInfo.canBeKicked || avatarInfo.canBeBanned || avatarInfo.canBeMuted || isShowGiveRights || isShowRemoveRights;
    const friend = friends.find(item => item.id === avatarInfo.webID);
    const canGiveHandItem = useMemo(() =>
    {
        const roomObject = GetOwnRoomObject();
        const carryId = roomObject?.model.getValue<number>(RoomObjectVariable.FIGURE_CARRY_OBJECT) || 0;

        return carryId > 0 && carryId < 999999;
    }, []);
    const processAction = (name: string) =>
    {
        let hideMenu = true;

        switch(name)
        {
            case 'profile_link': case 'open_profile': GetUserProfile(avatarInfo.webID); break;
            case 'moderate': hideMenu = false; setMode(MODE_MODERATE); break;
            case 'ban_with_duration': hideMenu = false; setMode(MODE_BAN); break;
            case 'mute': hideMenu = false; setMode(MODE_MUTE); break;
            case 'ambassador': hideMenu = false; setMode(MODE_AMBASSADOR); break;
            case 'actions': hideMenu = false; setMode(MODE_ACTIONS); break;
            case 'relationship': hideMenu = false; setMode(MODE_RELATIONSHIP); break;
            case 'whisper': DispatchUiEvent(new RoomWidgetUpdateChatInputContentEvent(RoomWidgetUpdateChatInputContentEvent.WHISPER, avatarInfo.name)); break;
            case 'friend': CreateLinkEvent(`friends/request/${ avatarInfo.webID }/${ avatarInfo.name }`); break;
            case 'respect': respectUser(avatarInfo.webID); if(userRespectRemaining > 1) hideMenu = false; break;
            case 'ignore': GetSessionDataManager().ignoreUser(avatarInfo.name); break;
            case 'unignore': GetSessionDataManager().unignoreUser(avatarInfo.name); break;
            case 'kick': case 'ambassador_kick': roomSession.sendKickMessage(avatarInfo.webID); break;
            case 'ban_hour': roomSession.sendBanMessage(avatarInfo.webID, 'RWUAM_BAN_USER_HOUR'); break;
            case 'ban_day': roomSession.sendBanMessage(avatarInfo.webID, 'RWUAM_BAN_USER_DAY'); break;
            case 'perm_ban': roomSession.sendBanMessage(avatarInfo.webID, 'RWUAM_BAN_USER_PERM'); break;
            case 'mute_2min': case 'ambassador_mute_2min': roomSession.sendMuteMessage(avatarInfo.webID, 2); break;
            case 'mute_5min': roomSession.sendMuteMessage(avatarInfo.webID, 5); break;
            case 'mute_10min': case 'ambassador_mute_10min': roomSession.sendMuteMessage(avatarInfo.webID, 10); break;
            case 'ambassador_mute_15min': roomSession.sendMuteMessage(avatarInfo.webID, 15); break;
            case 'ambassador_mute_60min': roomSession.sendMuteMessage(avatarInfo.webID, 60); break;
            case 'ambassador_mute_18hour': roomSession.sendMuteMessage(avatarInfo.webID, 1080); break;
            case 'ambassador_mute_36hour': roomSession.sendMuteMessage(avatarInfo.webID, 2160); break;
            case 'ambassador_mute_72hour': roomSession.sendMuteMessage(avatarInfo.webID, 4320); break;
            case 'ambassador_unmute': roomSession.sendMuteMessage(avatarInfo.webID, 0); break;
            case 'ambassador_alert': roomSession.sendAmbassadorAlertMessage(avatarInfo.webID); break;
            case 'give_rights': roomSession.sendGiveRightsMessage(avatarInfo.webID); break;
            case 'remove_rights': roomSession.sendTakeRightsMessage(avatarInfo.webID); break;
            case 'trade': SendMessageComposer(new TradingOpenComposer(avatarInfo.roomIndex)); break;
            case 'report': report(ReportType.BULLY, { reportedUserId: avatarInfo.webID }); break;
            case 'pass_handitem': SendMessageComposer(new RoomUnitGiveHandItemComposer(avatarInfo.webID)); break;
            case 'relationship_heart': SendMessageComposer(new SetRelationshipStatusComposer(avatarInfo.webID, MessengerFriend.RELATIONSHIP_HEART)); break;
            case 'relationship_smile': SendMessageComposer(new SetRelationshipStatusComposer(avatarInfo.webID, MessengerFriend.RELATIONSHIP_SMILE)); break;
            case 'relationship_bobba': SendMessageComposer(new SetRelationshipStatusComposer(avatarInfo.webID, MessengerFriend.RELATIONSHIP_BOBBA)); break;
            case 'no_relationship': SendMessageComposer(new SetRelationshipStatusComposer(avatarInfo.webID, MessengerFriend.RELATIONSHIP_NONE)); break;
            default: hideMenu = false;
        }

        if(hideMenu) onClose();
    };

    useEffect(() => setMode(MODE_ACTIONS), [ avatarInfo ]);

    let visible: string[] = [];
    if(mode === MODE_ACTIONS) visible = [
        ...(canRequestFriend(avatarInfo.webID) ? [ 'friend' ] : []),
        ...(avatarInfo.canTrade ? [ 'trade' ] : []), 'whisper',
        ...(userRespectRemaining > 0 ? [ 'respect' ] : []),
        ...(friend ? [ 'relationship' ] : []),
        ...(avatarInfo.isIgnored ? [ 'unignore' ] : [ 'ignore' ]),
        'report', ...(moderateMenuHasContent ? [ 'moderate' ] : []),
        ...(canGiveHandItem ? [ 'pass_handitem' ] : []),
        ...(avatarInfo.isAmbassador ? [ 'ambassador' ] : [])
    ];
    else if(mode === MODE_MODERATE) visible = [ ...(avatarInfo.canBeKicked ? [ 'kick' ] : []), ...(avatarInfo.canBeBanned ? [ 'ban_with_duration' ] : []), ...(avatarInfo.canBeMuted ? [ 'mute' ] : []), ...(isShowGiveRights ? [ 'give_rights' ] : []), ...(isShowRemoveRights ? [ 'remove_rights' ] : []), 'actions' ];
    else if(mode === MODE_BAN) visible = [ 'ban_hour', 'ban_day', 'perm_ban', 'actions' ];
    else if(mode === MODE_MUTE) visible = [ 'mute_2min', 'mute_5min', 'mute_10min', 'actions' ];
    else if(mode === MODE_RELATIONSHIP) visible = [ 'relationship_grid', 'no_relationship', 'actions' ];
    else if(mode === MODE_AMBASSADOR) visible = [ 'ambassador_kick', 'ambassador_alert', 'ambassador_mute_15min', 'ambassador_mute_60min', 'ambassador_mute_18hour', 'ambassador_mute_36hour', 'ambassador_mute_72hour', 'ambassador_unmute', 'actions' ];

    return <XmlContextMenuView
        objectId={ avatarInfo.roomIndex }
        category={ RoomObjectCategory.UNIT }
        userType={ avatarInfo.userType }
        width={ 151 }
        listHeight={ xmlMenuListHeight(...visible.map(name => name === 'relationship_grid' ? 25 : 26)) }
        layout={ AvatarMenuWidgetView }
        visibility={ xmlMenuVisibility(ACTIONS, visible) }
        captions={ { name: avatarInfo.name, respect: LocalizeText('infostand.button.respect', [ 'count' ], [ userRespectRemaining.toString() ]) } }
        slots={ { relationship_status: <HabboBitmapView className="habbo-layout-static-bitmap" assetName={ relationshipAsset(friend?.relationshipStatus) } alt="" stretchedX={ false } stretchedY={ false } /> } }
        onAction={ processAction }
        onClose={ onClose } />;
};
