import { RelationshipStatusEnum, RelationshipStatusInfoEvent, RelationshipStatusInfoMessageParser, RoomSessionFavoriteGroupUpdateEvent, RoomSessionUserBadgesEvent, RoomSessionUserFigureUpdateEvent, UserRelationshipsComposer } from '@nitrots/nitro-renderer';
import { Dispatch, FC, FocusEvent, KeyboardEvent, ReactNode, SetStateAction, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AvatarInfoUser, CloneObject, CreateLinkEvent, GetConfiguration, GetGroupInformation, GetSessionDataManager, GetUserProfile, LocalizeText, SendMessageComposer } from '../../../../../api';
import { LayoutAvatarImageView, LayoutBadgeImageView } from '../../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { useMessageEvent, useRoom, useRoomSessionManagerEvent } from '../../../../../hooks';
import { TruffleTextView, TruffleVolterBoldText, VOLTER_REGULAR_MODIFIED } from '../../../../../truffle';
import { UserviewTestView, UserviewTestViewSlot } from './UserviewTestView';

interface InfoStandWidgetUserViewProps
{
    avatarInfo: AvatarInfoUser;
    setAvatarInfo: Dispatch<SetStateAction<AvatarInfoUser>>;
    onClose: () => void;
}

export const InfoStandWidgetUserView: FC<InfoStandWidgetUserViewProps> = props =>
{
    const { avatarInfo = null, setAvatarInfo = null, onClose = null } = props;
    const [ motto, setMotto ] = useState<string>(null);
    const [ isEditingMotto, setIsEditingMotto ] = useState(false);
    const [ isProfileHovered, setIsProfileHovered ] = useState(false);
    const [ mottoTextHeight, setMottoTextHeight ] = useState(23);
    const [ panelHeight, setPanelHeight ] = useState(357);
    const [ relationships, setRelationships ] = useState<RelationshipStatusInfoMessageParser>(null);
    const panelRef = useRef<HTMLDivElement>();
    const mottoInputRef = useRef<HTMLInputElement>();
    const mottoRenderRef = useRef<HTMLDivElement>();
    const { roomSession = null } = useRoom();

    const saveMotto = (nextMotto: string) =>
    {
        if(!isEditingMotto || (nextMotto.length > GetConfiguration<number>('motto.max.length', 38))) return;

        roomSession.sendMottoMessage(nextMotto);
        setIsEditingMotto(false);
    }

    const onMottoBlur = (event: FocusEvent<HTMLInputElement>) => saveMotto(event.target.value);

    const onMottoKeyDown = (event: KeyboardEvent<HTMLInputElement>) =>
    {
        event.stopPropagation();

        if(event.key === 'Enter') saveMotto((event.target as HTMLInputElement).value);
    }

    useRoomSessionManagerEvent<RoomSessionUserBadgesEvent>(RoomSessionUserBadgesEvent.RSUBE_BADGES, event =>
    {
        if(!avatarInfo || (avatarInfo.webID !== event.userId)) return;

        const oldBadges = avatarInfo.badges.join('');

        if(oldBadges === event.badges.join('')) return;

        setAvatarInfo(prevValue =>
        {
            const newValue = CloneObject(prevValue);

            newValue.badges = event.badges;

            return newValue;
        });
    });

    useRoomSessionManagerEvent<RoomSessionUserFigureUpdateEvent>(RoomSessionUserFigureUpdateEvent.USER_FIGURE, event =>
    {
        if(!avatarInfo || (avatarInfo.roomIndex !== event.roomIndex)) return;

        setAvatarInfo(prevValue =>
        {
            const newValue = CloneObject(prevValue);

            newValue.figure = event.figure;
            newValue.motto = event.customInfo;
            newValue.achievementScore = event.activityPoints;

            return newValue;
        });
    });

    useRoomSessionManagerEvent<RoomSessionFavoriteGroupUpdateEvent>(RoomSessionFavoriteGroupUpdateEvent.FAVOURITE_GROUP_UPDATE, event =>
    {
        if(!avatarInfo || (avatarInfo.roomIndex !== event.roomIndex)) return;

        setAvatarInfo(prevValue =>
        {
            const newValue = CloneObject(prevValue);
            const clearGroup = ((event.status === -1) || (event.habboGroupId <= 0));

            newValue.groupId = clearGroup ? -1 : event.habboGroupId;
            newValue.groupName = clearGroup ? null : event.habboGroupName;
            newValue.groupBadgeId = clearGroup ? null : GetSessionDataManager().getGroupBadge(event.habboGroupId);

            return newValue;
        });
    });

    useMessageEvent<RelationshipStatusInfoEvent>(RelationshipStatusInfoEvent, event =>
    {
        const parser = event.getParser();

        if(!avatarInfo || (avatarInfo.webID !== parser.userId)) return;

        setRelationships(parser);
    });

    useEffect(() =>
    {
        if(!avatarInfo) return;

        setIsEditingMotto(false);
        setMotto(avatarInfo.motto);
        SendMessageComposer(new UserRelationshipsComposer(avatarInfo.webID));

        return () =>
        {
            setIsEditingMotto(false);
            setMotto(null);
            setRelationships(null);
        }
    }, [ avatarInfo ]);

    useLayoutEffect(() =>
    {
        if(!isEditingMotto || !mottoInputRef.current) return;

        const input = mottoInputRef.current;

        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
    }, [ isEditingMotto ]);

    const displayedMottoValue = motto ?? avatarInfo?.motto ?? '';
    const isOwnUser = (avatarInfo?.type === AvatarInfoUser.OWN_USER);
    const canEditMotto = isOwnUser && GetConfiguration<boolean>('infostand.motto.change.enabled', true);
    const emptyMottoText = LocalizeText('infostand.motto.change');
    const isMottoPlaceholder = isOwnUser && !displayedMottoValue;
    const displayedMotto = isEditingMotto ? displayedMottoValue : (isMottoPlaceholder ? emptyMottoText : (displayedMottoValue || ' '));
    const mottoColor = (isOwnUser && (isEditingMotto || isMottoPlaceholder)) ? 0xAAAAAA : 0xFFFFFF;

    useLayoutEffect(() =>
    {
        const canvas = mottoRenderRef.current?.querySelector('canvas');
        const nextHeight = Math.max(23, Math.min(50, (canvas?.height || 9) + 5));

        setMottoTextHeight(nextHeight);
    }, [ displayedMotto, isEditingMotto ]);

    useLayoutEffect(() =>
    {
        const elementList = panelRef.current?.querySelector<HTMLElement>('[data-habbo-node-name="infostand_element_list"]');

        if(!elementList) return;

        const resizePanel = () => setPanelHeight(Math.round(elementList.getBoundingClientRect().height) + 20);
        const observer = new ResizeObserver(resizePanel);

        resizePanel();
        observer.observe(elementList);

        return () => observer.disconnect();
    }, [ avatarInfo ]);

    if(!avatarInfo) return null;

    const showActivityPoints = GetConfiguration<boolean>('activity.point.display.enabled', true);
    const showRelationships = GetConfiguration<boolean>('relationship.status.enabled', true);
    const showHandItem = (avatarInfo.carryItem > 0) && (avatarInfo.carryItem < 999999);
    const showBadgesRank = avatarInfo.badgesRank >= 0;
    const isCrikey = displayedMottoValue.toLocaleLowerCase().includes('crikey');
    const mottoContainerHeight = mottoTextHeight + 3;

    const beginMottoEditing = () =>
    {
        if(!canEditMotto) return;

        if(isMottoPlaceholder) setMotto('');

        setIsEditingMotto(true);
        requestAnimationFrame(() => mottoInputRef.current?.focus());
    }

    const relationshipFor = (type: number) => (relationships?.relationshipStatusMap.hasKey(type) ? relationships.relationshipStatusMap.getValue(type) : null);
    const relationshipRows = [
        { type: RelationshipStatusEnum.HEART, name: 'heart', data: relationshipFor(RelationshipStatusEnum.HEART) },
        { type: RelationshipStatusEnum.SMILE, name: 'smile', data: relationshipFor(RelationshipStatusEnum.SMILE) },
        { type: RelationshipStatusEnum.BOBBA, name: 'bobba', data: relationshipFor(RelationshipStatusEnum.BOBBA) }
    ];
    const badgeSlot = (index: number) => avatarInfo.badges[index]
        ? <LayoutBadgeImageView badgeCode={ avatarInfo.badges[index] } showInfo={ true } />
        : null;
    const slots: Partial<Record<UserviewTestViewSlot, ReactNode>> = {
        home_icon: <HabboBitmapView className="infostand-xml-home-icon" assetName="icon_home" alt="" stretchedX={ false } stretchedY={ false } pivotPoint="top_left" />,
        name_text: <button type="button" className="infostand-xml-profile-name" onMouseEnter={ () => setIsProfileHovered(true) } onMouseLeave={ () => setIsProfileHovered(false) }><TruffleVolterBoldText text={ avatarInfo.name } color={ isProfileHovered ? 0x91C2FF : 0xFFFFFF } /></button>,
        avatar_image: <div className="infostand-xml-avatar"><LayoutAvatarImageView figure={ avatarInfo.figure } direction={ 4 } /></div>,
        badge_0: badgeSlot(0),
        badge_1: badgeSlot(1),
        badge_2: badgeSlot(2),
        badge_3: badgeSlot(3),
        badge_4: badgeSlot(4),
        badge_group: avatarInfo.groupId > 0
            ? <button type="button" className="infostand-xml-group-badge" onClick={ event =>
            {
                event.stopPropagation();
                GetGroupInformation(avatarInfo.groupId);
            } }><LayoutBadgeImageView badgeCode={ avatarInfo.groupBadgeId } isGroup={ true } showInfo={ true } customTitle={ avatarInfo.groupName } /></button>
            : null,
        motto_text: <div className={ `infostand-xml-motto${ canEditMotto ? ' is-editable' : '' }` } onMouseDown={ event =>
        {
            if(!canEditMotto) return;

            event.preventDefault();
            beginMottoEditing();
        } }>
            <div ref={ mottoRenderRef } className="infostand-xml-motto-render"><TruffleTextView format={ VOLTER_REGULAR_MODIFIED } color={ mottoColor } width={ 140 } wordWrap text={ displayedMotto } /></div>
            { isEditingMotto && <input ref={ mottoInputRef } type="text" className="infostand-xml-motto-input" maxLength={ GetConfiguration<number>('motto.max.length', 38) } value={ motto || '' } onClick={ event => event.stopPropagation() } onChange={ event => setMotto(event.currentTarget.value) } onBlur={ onMottoBlur } onKeyDown={ onMottoKeyDown } autoFocus /> }
        </div>
    };
    const captions: Partial<Record<UserviewTestViewSlot, string>> = {
        name_text: avatarInfo.name,
        badges_rank_text: showBadgesRank ? LocalizeText('infostand.text.badges_rank', [ 'rank' ], [ `#${ avatarInfo.badgesRank }` ]) : '',
        score_value: avatarInfo.achievementScore.toString(),
        handitem_txt: showHandItem ? LocalizeText('infostand.text.handitem', [ 'item' ], [ LocalizeText('handitem' + avatarInfo.carryItem) ]) : ''
    };
    const visibility: Partial<Record<UserviewTestViewSlot, boolean>> = {
        avatar_image: !isCrikey,
        sticker_croco: isCrikey,
        'changemotto.image': canEditMotto,
        badges_rank_spacer: showBadgesRank,
        badges_rank_region: showBadgesRank,
        score_spacer: showActivityPoints,
        score_text: showActivityPoints,
        score_value: showActivityPoints,
        handitem_spacer: showHandItem,
        handitem_txt: showHandItem,
        relationship_status_container: showRelationships
    };

    for(const row of relationshipRows)
    {
        const rowName = `relationship_${ row.name }` as UserviewTestViewSlot;
        const userName = `${ row.name }_randomusername` as UserviewTestViewSlot;
        const othersName = `${ row.name }_others` as UserviewTestViewSlot;
        const friendCount = row.data?.friendCount || 0;

        visibility[rowName] = showRelationships && friendCount > 0;
        visibility[othersName] = showRelationships && friendCount > 1;
        captions[userName] = row.data?.randomFriendName || '';
        captions[othersName] = friendCount > 1 ? LocalizeText(`infostand.relstatus.${ row.name }.others`, [ 'amount' ], [ (friendCount - 1).toString() ]) : '';
    }

    const runtimeController = {
        rootSize: { width: 190, height: panelHeight },
        geometryOverrides: {
            info_border: { height: panelHeight },
            motto_container: { height: mottoContainerHeight },
            motto_text: { height: mottoTextHeight }
        }
    };

    return <div ref={ panelRef } className="infostand-xml-controller-root"><HabboLayoutRuntimeProvider controller={ runtimeController }><UserviewTestView
        className="nitro-infostand-user-layout"
        slots={ slots }
        captions={ captions }
        visibility={ visibility }
        onClose={ onClose }
        onAction={ name =>
        {
            if([ 'home_icon', 'profile_link', 'avatar_image_profile_link' ].includes(name)) GetUserProfile(avatarInfo.webID);
            if((name === 'badges_rank_region') && showBadgesRank) CreateLinkEvent('badge_leaderboard/0/-1/0');

            const relationship = relationshipRows.find(row => `${ row.name }_randomusername` === name)?.data;

            if(relationship) GetUserProfile(relationship.randomFriendId);
        } } /></HabboLayoutRuntimeProvider></div>;
}
