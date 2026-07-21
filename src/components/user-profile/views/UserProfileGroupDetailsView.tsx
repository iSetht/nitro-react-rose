import { GroupDeleteComposer, GroupInformationParser, GroupRemoveMemberComposer, HabboGroupEntryData } from '@nitrots/nitro-renderer';
import { HABBO_STYLES } from 'truffle-text';
import { FC } from 'react';
import { CatalogPageName, CreateLinkEvent, GetConfiguration, GetGroupManager, GetGroupMembers, GetSessionDataManager, GroupMembershipType, GroupType, LocalizeText, SendMessageComposer, TryJoinGroup, TryVisitRoom } from '../../../api';
import { LayoutBadgeImageView } from '../../../common';
import { HabboBitmapView } from '../../../common/habbo';
import { useNotification } from '../../../hooks';
import { TruffleTextView } from '../../../truffle';

const U_REGULAR_UNDERLINED = { ...HABBO_STYLES.u_regular, underline: true };
const U_BOLD_UNDERLINED = { ...HABBO_STYLES.u_bold, underline: true };

interface UserProfileGroupDetailsViewProps
{
    groupInformation: GroupInformationParser;
    groupEntry: HabboGroupEntryData;
    onProfileRefresh: () => void;
}

export const UserProfileGroupDetailsView: FC<UserProfileGroupDetailsViewProps> = ({ groupInformation, groupEntry, onProfileRefresh }) =>
{
    const { showConfirm = null } = useNotification();
    const isOwner = groupInformation.isOwner;
    const isAdmin = groupInformation.isAdmin;
    const isMember = groupInformation.membershipType === GroupMembershipType.MEMBER;
    const isPending = groupInformation.membershipType === GroupMembershipType.REQUEST_PENDING;
    const showManage = isOwner;
    const showDelete = GetConfiguration<boolean>('group.deletion.enabled', true) && isOwner;
    const manageY = groupInformation.pendingRequestsCount > 0 ? 137 : 121;
    const deleteY = showManage ? manageY + 18 : 121;
    const groupNameX = groupInformation.canMembersDecorate ? 140 : 125;
    const created = LocalizeText('group.created', [ 'date', 'owner' ], [ groupInformation.createdAt, groupInformation.ownerName ]);
    const members = LocalizeText('group.membercount', [ 'totalMembers' ], [ groupInformation.membersCount.toString() ]);
    const roomLink = LocalizeText('group.linktobase', [ 'room_name' ], [ groupInformation.roomName ]);

    const leave = () => showConfirm(LocalizeText('group.leaveconfirm.desc'), () =>
    {
        SendMessageComposer(new GroupRemoveMemberComposer(groupInformation.id, GetSessionDataManager().userId));
        onProfileRefresh();
    }, null);
    const deleteGroup = () => showConfirm(LocalizeText('group.deleteconfirm.desc'), () =>
    {
        SendMessageComposer(new GroupDeleteComposer(groupInformation.id));
        onProfileRefresh();
    }, null, null, null, LocalizeText('group.deleteconfirm.title'));

    return <div className="user-profile-group-xml-details">
        <div className="user-profile-group-name" style={ { left: groupNameX } }><TruffleTextView text={ groupInformation.title } format="u_bold" /></div>
        <div className="user-profile-group-type" title={ LocalizeText(`group.edit.settings.type.${ [ 'regular', 'exclusive', 'private' ][groupInformation.type] }.help`) }>
            <HabboBitmapView assetName={ `\${image.library.url}guilds/grouptype_icon_${ groupInformation.type === 0 ? 5 : groupInformation.type }.png` } alt="" stretchedX={ false } stretchedY={ false } />
        </div>
        { groupInformation.canMembersDecorate && <div className="user-profile-group-decorate" title={ LocalizeText('group.memberscandecorate') }>
            <HabboBitmapView assetName="${image.library.url}guilds/group_decorate_icon.png" alt="" stretchedX={ false } stretchedY={ false } />
        </div> }
        <div className="user-profile-group-created"><TruffleTextView text={ created } format="u_small" /></div>
        <div className="user-profile-group-logo"><LayoutBadgeImageView badgeCode={ groupInformation.badge } isGroup={ true } /></div>
        <div className="user-profile-group-description"><TruffleTextView text={ groupInformation.description } format="u_regular" width={ 215 } wordWrap /></div>
        <button type="button" className="user-profile-group-action members" onClick={ () => GetGroupMembers(groupInformation.id) }><TruffleTextView text={ members } format={ U_BOLD_UNDERLINED } /></button>
        { groupInformation.pendingRequestsCount > 0 && <button type="button" className="user-profile-group-action pending" onClick={ () => GetGroupMembers(groupInformation.id, 2) }><TruffleTextView text={ LocalizeText('group.pendingmembercount', [ 'amount' ], [ groupInformation.pendingRequestsCount.toString() ]) } format="u_bold" /></button> }
        { showManage && <button type="button" className="user-profile-group-action dynamic" style={ { top: manageY } } onClick={ () => GetGroupManager(groupInformation.id) }><TruffleTextView text={ LocalizeText('group.manage') } format={ U_REGULAR_UNDERLINED } /></button> }
        { showDelete && <button type="button" className="user-profile-group-action dynamic" style={ { top: deleteY } } onClick={ deleteGroup }><TruffleTextView text={ LocalizeText('group.delete') } format={ U_REGULAR_UNDERLINED } /></button> }
        { groupInformation.roomId > -1 && <button type="button" className="user-profile-group-link room" onClick={ () => TryVisitRoom(groupInformation.roomId) }><TruffleTextView text={ roomLink } format={ U_REGULAR_UNDERLINED } /></button> }
        <button type="button" className="user-profile-group-link furni" onClick={ () => CreateLinkEvent(`catalog/open/${ CatalogPageName.GUILD_CUSTOM_FURNI }`) }><TruffleTextView text={ LocalizeText('group.buyfurni') } format={ U_REGULAR_UNDERLINED } /></button>
        <button type="button" className="user-profile-group-link popular" onClick={ () => CreateLinkEvent('navigator/search/groups') }><TruffleTextView text={ LocalizeText('group.showgroups') } format={ U_REGULAR_UNDERLINED } /></button>
        { groupEntry?.hasForum && <button type="button" className="user-profile-group-link forum" onClick={ () => CreateLinkEvent(`groupforum/${ groupInformation.id }`) }><TruffleTextView text={ LocalizeText('group.showforum') } format={ U_REGULAR_UNDERLINED } /></button> }
        { isOwner && <div className="user-profile-group-membership-icon" title={ LocalizeText('group.youareowner') }><i className="icon icon-group-owner" /></div> }
        { !isOwner && isAdmin && <div className="user-profile-group-membership-icon" title={ LocalizeText('group.youareadmin') }><i className="icon icon-group-admin" /></div> }
        { !isOwner && !isAdmin && isMember && <div className="user-profile-group-membership-icon" title={ LocalizeText('group.youaremember') }><i className="icon icon-group-member" /></div> }
        { isPending && <div className="user-profile-group-membership-text"><TruffleTextView text={ LocalizeText('group.membershippending') } format="u_bold" /></div> }
        { !isOwner && !isPending && isMember && <button type="button" className="user-profile-group-button" onClick={ leave }><TruffleTextView text={ LocalizeText('group.leave') } format="u_bold" color={ 0xFFFFFF } /></button> }
        { !isMember && !isPending && groupInformation.type === GroupType.REGULAR && <button type="button" className="user-profile-group-button" onClick={ () => TryJoinGroup(groupInformation.id) }><TruffleTextView text={ LocalizeText('group.join') } format="u_bold" color={ 0xFFFFFF } /></button> }
        { !isMember && !isPending && groupInformation.type === GroupType.EXCLUSIVE && <button type="button" className="user-profile-group-button wide" onClick={ () => TryJoinGroup(groupInformation.id) }><TruffleTextView text={ LocalizeText('group.requestmembership') } format="u_bold" color={ 0xFFFFFF } /></button> }
    </div>;
};
