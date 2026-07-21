import { ExtendedProfileChangedMessageEvent, FriendlyTime, GroupInformationComposer, GroupInformationEvent, GroupInformationParser, HabboGroupEntryData, RelationshipStatusEnum, RelationshipStatusInfoEvent, RelationshipStatusInfoMessageParser, RequestFriendComposer, RoomEngineObjectEvent, RoomObjectCategory, RoomObjectType, UserCurrentBadgesComposer, UserCurrentBadgesEvent, UserProfileEvent, UserProfileParser, UserRelationshipsComposer } from '@nitrots/nitro-renderer';
import { FC, ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CreateLinkEvent, GetConfiguration, GetRoomSession, GetSessionDataManager, GetUserProfile, LocalizeText, SendMessageComposer, ToggleFavoriteGroup } from '../../api';
import { DraggableWindow, LayoutAvatarImageView, LayoutBadgeImageView } from '../../common';
import { HabboLayoutRuntimeProvider } from '../../common/habbo';
import { useMessageEvent, useNotification, useRoomEngineEvent } from '../../hooks';
import { TruffleTextView, VOLTER_REGULAR_MODIFIED } from '../../truffle';
import { GroupEntryView, GroupEntryViewSlot } from './layouts/GroupEntryView';
import { NewExtendedProfileView, NewExtendedProfileViewSlot } from './layouts/NewExtendedProfileView';
import { NoGroupsView } from './layouts/NoGroupsView';
import { UserProfileGroupDetailsView } from './views/UserProfileGroupDetailsView';

const relationshipName = (type: number) => RelationshipStatusEnum.RELATIONSHIP_NAMES[type].toLocaleLowerCase();
const escapeFlashText = (value: string | number) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const boldLabelValue = (localizationKey: string, value: string | number) =>
{
    const label = LocalizeText(localizationKey)
        .replace(/<[^>]*>/g, '')
        .replace(/%[^%]+%|\$\{[^}]+\}/g, '')
        .trim();

    return `<b>${ escapeFlashText(label) }</b> ${ escapeFlashText(value) }`;
};

const BadgeDetailsView: FC<{ badgeCode: string; left: number; top: number }> = ({ badgeCode, left, top }) =>
{
    return createPortal(<div className="user-profile-badge-details" style={ { left, top } }>
        <LayoutBadgeImageView badgeCode={ badgeCode } showInfo classNames={ [ 'user-profile-badge-details-anchor' ] } />
    </div>, document.body);
};

const GroupEntry: FC<{
    group: HabboGroupEntryData;
    isOwnProfile: boolean;
    selected: boolean;
    onSelect: () => void;
}> = ({ group, isOwnProfile, selected, onSelect }) =>
{
    const slots: Partial<Record<GroupEntryViewSlot, ReactNode>> = {
        group_pic_bitmap: <LayoutBadgeImageView badgeCode={ group.badgeCode } isGroup={ true } />
    };
    const visibility: Partial<Record<GroupEntryViewSlot, boolean>> = {
        bg_selected_bitmap: selected,
        bg_unselected_bitmap: !selected,
        clear_favourite: isOwnProfile && group.favourite,
        make_favourite: isOwnProfile && !group.favourite
    };

    return <GroupEntryView
        className="user-profile-group-entry"
        slots={ slots }
        visibility={ visibility }
        onAction={ (name, event) =>
        {
            if(name === 'clear_favourite' || name === 'make_favourite')
            {
                event.stopPropagation();
                ToggleFavoriteGroup(group);
                return;
            }

            if(name === 'bg_region') onSelect();
        } } />;
};

export const UserProfileView: FC = () =>
{
    const [ userProfile, setUserProfile ] = useState<UserProfileParser>(null);
    const [ userBadges, setUserBadges ] = useState<string[]>([]);
    const [ relationships, setRelationships ] = useState<RelationshipStatusInfoMessageParser>(null);
    const [ requestSent, setRequestSent ] = useState(false);
    const [ selectedGroupId, setSelectedGroupId ] = useState(0);
    const [ groupInformation, setGroupInformation ] = useState<GroupInformationParser>(null);
    const [ hoveredBadge, setHoveredBadge ] = useState<{ badgeCode: string; left: number; top: number }>(null);
    const [ isBlocked, setIsBlocked ] = useState(false);
    const { showConfirm = null, simpleAlert = null } = useNotification();

    const onClose = () =>
    {
        setUserProfile(null);
        setUserBadges([]);
        setRelationships(null);
        setGroupInformation(null);
        setHoveredBadge(null);
    };

    useMessageEvent<UserCurrentBadgesEvent>(UserCurrentBadgesEvent, event =>
    {
        const parser = event.getParser();

        if(parser.userId !== userProfile?.id) return;

        setUserBadges(parser.badges || []);
    });

    useMessageEvent<RelationshipStatusInfoEvent>(RelationshipStatusInfoEvent, event =>
    {
        const parser = event.getParser();

        if(parser.userId !== userProfile?.id) return;

        setRelationships(parser);
    });

    useMessageEvent<GroupInformationEvent>(GroupInformationEvent, event =>
    {
        const parser = event.getParser();

        if(parser.id !== selectedGroupId || parser.flag) return;

        setGroupInformation(parser);
    });

    useMessageEvent<UserProfileEvent>(UserProfileEvent, event =>
    {
        const parser = event.getParser();

        setUserProfile(current =>
        {
            if(current?.id !== parser.id)
            {
                setUserBadges([]);
                setRelationships(null);
                setGroupInformation(null);
                setHoveredBadge(null);
            }

            return parser;
        });
        setRequestSent(parser.requestSent);
        setIsBlocked(GetSessionDataManager().isUserIgnored(parser.username));
        SendMessageComposer(new UserCurrentBadgesComposer(parser.id));
        SendMessageComposer(new UserRelationshipsComposer(parser.id));
    });

    useMessageEvent<ExtendedProfileChangedMessageEvent>(ExtendedProfileChangedMessageEvent, event =>
    {
        const parser = event.getParser();

        if(parser.userId === userProfile?.id) GetUserProfile(parser.userId);
    });

    useRoomEngineEvent<RoomEngineObjectEvent>(RoomEngineObjectEvent.SELECTED, event =>
    {
        if(!userProfile || event.category !== RoomObjectCategory.UNIT) return;

        const userData = GetRoomSession()?.userDataManager.getUserDataByIndex(event.objectId);

        if(userData?.type === RoomObjectType.USER) GetUserProfile(userData.webID);
    });

    useEffect(() =>
    {
        const groups = userProfile?.groups || [];

        if(!groups.length)
        {
            setSelectedGroupId(0);
            setGroupInformation(null);
            return;
        }

        setSelectedGroupId(current => groups.some(group => group.groupId === current) ? current : groups[0].groupId);
    }, [ userProfile ]);

    useEffect(() =>
    {
        if(selectedGroupId <= 0) return;

        setGroupInformation(null);
        SendMessageComposer(new GroupInformationComposer(selectedGroupId, false));
    }, [ selectedGroupId ]);

    if(!userProfile) return null;

    const isOwnProfile = userProfile.id === GetSessionDataManager().userId;
    const canAddFriend = !isOwnProfile && !userProfile.isMyFriend && !requestSent;
    const showActivityPoints = GetConfiguration<boolean>('activity.point.display.enabled', true);
    const showRelationships = GetConfiguration<boolean>('relationship.status.enabled', true);
    const relationshipRows = [ RelationshipStatusEnum.HEART, RelationshipStatusEnum.SMILE, RelationshipStatusEnum.BOBBA ].map(type => ({
        type,
        name: relationshipName(type),
        data: relationships?.relationshipStatusMap.hasKey(type) ? relationships.relationshipStatusMap.getValue(type) : null
    }));
    const badgeSlot = (index: number) => userBadges[index]
        ? <div className="user-profile-badge" onMouseEnter={ event =>
        {
            const rectangle = event.currentTarget.getBoundingClientRect();

            setHoveredBadge({ badgeCode: userBadges[index], left: rectangle.left, top: rectangle.top });
        } } onMouseLeave={ () => setHoveredBadge(null) }>
            <LayoutBadgeImageView badgeCode={ userBadges[index] } />
        </div>
        : null;
    const slots: Partial<Record<NewExtendedProfileViewSlot, ReactNode>> = {
        avatar_image: <div className="user-profile-xml-avatar"><LayoutAvatarImageView figure={ userProfile.figure } direction={ 2 } /></div>,
        badge_0: badgeSlot(0),
        badge_1: badgeSlot(1),
        badge_2: badgeSlot(2),
        badge_3: badgeSlot(3),
        badge_4: badgeSlot(4),
        heart_head: relationshipRows[0].data?.friendCount > 0 ? <LayoutAvatarImageView classNames={ [ 'user-profile-relationship-head' ] } figure={ relationshipRows[0].data.randomFriendFigure } headOnly={ true } direction={ 4 } /> : null,
        smile_head: relationshipRows[1].data?.friendCount > 0 ? <LayoutAvatarImageView classNames={ [ 'user-profile-relationship-head' ] } figure={ relationshipRows[1].data.randomFriendFigure } headOnly={ true } direction={ 4 } /> : null,
        bobba_head: relationshipRows[2].data?.friendCount > 0 ? <LayoutAvatarImageView classNames={ [ 'user-profile-relationship-head' ] } figure={ relationshipRows[2].data.randomFriendFigure } headOnly={ true } direction={ 4 } /> : null,
        groups_list: <div className="user-profile-groups-list">{ userProfile.groups.map(group => <GroupEntry key={ group.groupId } group={ group } isOwnProfile={ isOwnProfile } selected={ selectedGroupId === group.groupId } onSelect={ () => setSelectedGroupId(group.groupId) } />) }</div>,
        group_cont: userProfile.groups.length
            ? <div className="user-profile-group-details">{ groupInformation && <UserProfileGroupDetailsView groupInformation={ groupInformation } groupEntry={ userProfile.groups.find(group => group.groupId === groupInformation.id) } onProfileRefresh={ () => GetUserProfile(userProfile.id) } /> }</div>
            : <NoGroupsView captions={ { no_groups_caption: LocalizeText(isOwnProfile ? 'extendedprofile.nogroups.me' : 'extendedprofile.nogroups.user') } } onAction={ name => name === 'view_groups_button' && CreateLinkEvent('navigator/search/groups') } />,
        blocked_html: <button type="button" className="user-profile-blocked-message" onClick={ () =>
        {
            showConfirm(LocalizeText('extendedprofile.unblock_player.desc'), () =>
            {
                GetSessionDataManager().unignoreUser(userProfile.username);
                setIsBlocked(false);
            }, null, null, null, LocalizeText('extendedprofile.unblock_player.title'));
        } }><TruffleTextView text={ LocalizeText('extendedprofile.blocked') } format={ VOLTER_REGULAR_MODIFIED } color={ 0x000000 } width={ 218 } wordWrap /></button>
    };
    const captions: Partial<Record<NewExtendedProfileViewSlot, string>> = {
        user_name: LocalizeText('extendedprofile.username', [ 'username' ], [ userProfile.username ]),
        motto_txt: userProfile.motto,
        user_created: boldLabelValue('extendedprofile.created', userProfile.registration),
        user_activity_points: boldLabelValue('extendedprofile.activitypoints', userProfile.achievementPoints),
        user_last_login: boldLabelValue('extendedprofile.last.login', userProfile.secondsSinceLastVisit === -1 ? '-' : FriendlyTime.format(userProfile.secondsSinceLastVisit, '.ago', 2)),
        friend_count: boldLabelValue('extendedprofile.friends.count', userProfile.friendsCount === -1 ? '-' : userProfile.friendsCount),
        status_txt: LocalizeText(userProfile.isMyFriend ? 'extendedprofile.friend' : 'extendedprofile.me'),
        total_group_count: boldLabelValue('extendedprofile.groups.count', userProfile.groups.length)
    };
    const visibility: Partial<Record<NewExtendedProfileViewSlot, boolean>> = {
        user_activity_points: showActivityPoints,
        online_icon: userProfile.isOnline,
        offline_icon: !userProfile.isOnline,
        hidden_icon: false,
        addasfriend_button: canAddFriend,
        friend_request_sent_txt: requestSent,
        ok_icon: userProfile.isMyFriend || isOwnProfile,
        status_txt: userProfile.isMyFriend || isOwnProfile,
        change_own_attributes: isOwnProfile,
        rel_status_label_txt: showRelationships,
        relationships: showRelationships,
        groups_list: userProfile.groups.length > 0,
        bottom: true,
        full_profile_hidden: false,
        blocked_container: isBlocked,
        block_button: !isOwnProfile,
        badgeRank: false,
        badgeCountRegion: false,
        levelRegion: false
    };

    for(const row of relationshipRows)
    {
        const friendCount = row.data?.friendCount || 0;

        captions[`${ row.name }_friend_name_link_text` as NewExtendedProfileViewSlot] = friendCount > 0 ? row.data.randomFriendName : LocalizeText('extendedprofile.add.friends');
        captions[`${ row.name }_txt` as NewExtendedProfileViewSlot] = friendCount > 1
            ? LocalizeText(`extendedprofile.relstatus.others.${ row.name }`, [ 'count' ], [ (friendCount - 1).toString() ])
            : LocalizeText('extendedprofile.no.friends.in.this.category');
        visibility[`${ row.name }_head` as NewExtendedProfileViewSlot] = friendCount > 0;
        visibility[`${ row.name }_txt` as NewExtendedProfileViewSlot] = friendCount !== 1;
    }

    return <DraggableWindow uniqueKey="nitro-user-profile" handleSelector=".user-profile-layout .habbo-layout-frame-drag-region">
        <HabboLayoutRuntimeProvider controller={ { textStyles: { motto_txt: 'u_italic', heart_txt: 'il_regular', smile_txt: 'il_regular', bobba_txt: 'il_regular' }} }>
            <div className="user-profile-xml-controller">
                <NewExtendedProfileView
                    className="user-profile-layout"
                    slots={ slots }
                    captions={ captions }
                    visibility={ visibility }
                    onClose={ onClose }
                    onAction={ name =>
                    {
                        if(name === 'addasfriend_button' && canAddFriend)
                        {
                            setRequestSent(true);
                            SendMessageComposer(new RequestFriendComposer(userProfile.username));
                        }
                        if(name === 'rooms_button') CreateLinkEvent(`navigator/search/hotel_view/owner:${ userProfile.username }`);
                        if(name === 'change_looks') CreateLinkEvent('avatareditor/open');
                        if(name === 'change_badges') CreateLinkEvent('inventory/open/badges');
                        if(name === 'badgeCountRegion') CreateLinkEvent('badge_leaderboard/0/-1/0');
                        if(name === 'block_button') showConfirm(LocalizeText('extendedprofile.block_player.desc'), () =>
                        {
                            GetSessionDataManager().ignoredUsersManager.ignoreUserId(userProfile.id);
                            setIsBlocked(true);
                        }, null, null, null, LocalizeText('extendedprofile.block_player.title'));

                        const relationship = relationshipRows.find(row => `${ row.name }_friend_name_link_region` === name);

                        if(relationship?.data?.randomFriendId) GetUserProfile(relationship.data.randomFriendId);
                        else if(relationship) simpleAlert(LocalizeText('extendedprofile.add.friends.alert.body'), null, 'friendbar/findfriends', null, LocalizeText('extendedprofile.add.friends.alert.title'));
                    } } />
                { hoveredBadge && <BadgeDetailsView badgeCode={ hoveredBadge.badgeCode } left={ hoveredBadge.left } top={ hoveredBadge.top } /> }
            </div>
        </HabboLayoutRuntimeProvider>
    </DraggableWindow>;
};
