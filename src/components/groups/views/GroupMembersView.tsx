import { GroupAdminGiveComposer, GroupAdminTakeComposer, GroupConfirmMemberRemoveEvent, GroupConfirmRemoveMemberComposer, GroupMemberParser, GroupMembersComposer, GroupMembersEvent, GroupMembersParser, GroupMembershipAcceptComposer, GroupMembershipDeclineComposer, GroupMembershipRequestedMessageEvent, GroupRank, GroupRemoveMemberComposer, GuildMemberMgmtFailedMessageEvent, ILinkEventTracker } from '@nitrots/nitro-renderer';
import { HABBO_STYLES } from 'truffle-text';
import { FC, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AddEventLinkTracker, GetSessionDataManager, GetUserProfile, LocalizeText, RemoveLinkEventTracker, SendMessageComposer } from '../../../api';
import { DraggableWindow, LayoutAvatarImageView, LayoutBadgeImageView } from '../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider, resolveWindowType, SkinRegistryView } from '../../../common/habbo';
import { useMessageEvent } from '../../../hooks';
import { TruffleTextView } from '../../../truffle';
import { InventorySelectView } from '../../inventory/views/controls/InventoryFlashControls';
import { GroupInfoWindowView, GroupInfoWindowViewSlot } from '../layouts/GroupInfoWindowView';
import { HabboWindowAlertView, HabboWindowAlertViewSlot } from '../layouts/HabboWindowAlertView';
import { HabboWindowConfirmView, HabboWindowConfirmViewSlot } from '../layouts/HabboWindowConfirmView';
import { MemberEntryView, MemberEntryViewSlot } from '../layouts/MemberEntryView';

const SEARCH_DELAY = 1000;
const REQUEST_RATE_LIMIT = 500;

interface DialogState
{
    title: string;
    description: string;
}

interface KickConfirmationState extends DialogState
{
    groupId: number;
    userId: number;
}

const LoadingIconView: FC = () =>
{
    const [ style, setStyle ] = useState(23);
    const skin = resolveWindowType('icon', String(style));

    useEffect(() =>
    {
        const interval = window.setInterval(() => setStyle(current => current >= 26 ? 23 : current + 1), 160);

        return () => window.clearInterval(interval);
    }, []);

    if(!skin?.registryId || !skin.layout) return null;

    return <SkinRegistryView registryId={ skin.registryId } layout={ skin.layout } state="default" template={ `icon_${ style }` } />;
};

interface SearchInputViewProps
{
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
}

const SearchInputView: FC<SearchInputViewProps> = ({ value, placeholder, onChange }) =>
{
    return <div className="group-members-search-input">
        <div className="group-members-search-text" aria-hidden="true">
            <TruffleTextView text={ value || placeholder } format="u_regular" color={ 0x000000 } />
        </div>
        <input aria-label={ placeholder } value={ value } onChange={ event => onChange(event.target.value) } />
    </div>;
};

interface PageInputViewProps
{
    value: string;
    onChange: (value: string) => void;
    onCommit: () => void;
}

const PageInputView: FC<PageInputViewProps> = ({ value, onChange, onCommit }) =>
{
    const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) =>
    {
        if(event.key !== 'Enter') return;

        event.preventDefault();
        onCommit();
    };

    return <div className="group-members-page-input">
        <div aria-hidden="true"><TruffleTextView text={ value } format="u_regular" color={ 0x000000 } /></div>
        <input inputMode="numeric" value={ value } onChange={ event => onChange(event.target.value.replace(/\D/g, '')) } onBlur={ onCommit } onKeyDown={ onKeyDown } />
    </div>;
};

interface MemberEntryProps
{
    member: GroupMemberParser;
    data: GroupMembersParser;
    onRefresh: () => void;
    onKick: (member: GroupMemberParser) => void;
}

const MemberEntry: FC<MemberEntryProps> = ({ member, data, onRefresh, onKick }) =>
{
    const [ actionHovering, setActionHovering ] = useState(false);
    const [ removeState, setRemoveState ] = useState<'off' | 'over' | 'down'>('off');
    const isSelf = member.id === GetSessionDataManager().userId;
    const isOwner = member.rank === GroupRank.OWNER;
    const isAdmin = member.rank === GroupRank.ADMIN;
    const isMember = member.rank !== GroupRank.REQUESTED && member.rank !== GroupRank.DELETED;
    const canManage = data.admin;
    const actionVisible = !isSelf && canManage;
    const removeVisible = !isOwner && !isSelf && canManage;
    const actionKey = isOwner
        ? 'group.members.owner'
        : isAdmin
            ? 'group.members.removerights'
            : member.rank === GroupRank.REQUESTED
                ? 'group.members.accept'
                : 'group.members.giverights';
    const actionEnabled = !isOwner;
    const actionFormat = useMemo(() => actionEnabled ? { ...HABBO_STYLES.u_tool_tip, underline: true } : HABBO_STYLES.u_tool_tip, [ actionEnabled ]);
    const slots: Partial<Record<MemberEntryViewSlot, ReactNode>> = {
        avatar_image: <div className="group-members-avatar"><LayoutAvatarImageView figure={ member.figure } headOnly direction={ 2 } /></div>,
        user_name_txt: <div className="group-members-user-name"><TruffleTextView text={ member.name } format="u_bold" color={ 0x000000 } /></div>,
        action_link: <div className="group-members-action-text"><TruffleTextView text={ LocalizeText(actionKey) } format={ actionFormat } color={ actionHovering ? 0x2AA1FC : 0x000000 } /></div>,
        remove_region: <div
            className="group-members-remove-button"
            title={ LocalizeText(member.rank === GroupRank.REQUESTED ? 'group.members.reject' : 'group.members.kick') }
            onMouseEnter={ () => setRemoveState('over') }
            onMouseLeave={ () => setRemoveState('off') }
            onMouseDown={ () => setRemoveState('down') }
            onMouseUp={ () => setRemoveState('over') }>
            <HabboBitmapView assetName={ `\${image.library.url}guilds/icon_close_${ removeState }.png` } alt="" stretchedX={ false } stretchedY={ false } />
        </div>
    };
    const visibility: Partial<Record<MemberEntryViewSlot, boolean>> = {
        action_link_region: actionVisible,
        admin_container: isAdmin || canManage,
        icon_admin_off: isMember && (actionHovering ? !isAdmin : isAdmin),
        icon_admin_over: isMember && (actionHovering ? isAdmin : !isAdmin),
        icon_owner: isOwner,
        block_region: false,
        remove_region: removeVisible,
        icon_close_off: removeState === 'off',
        icon_close_over: removeState === 'over',
        icon_close_down: removeState === 'down',
        member_since_txt: !actionVisible && !!member.joinedAt
    };
    const captions: Partial<Record<MemberEntryViewSlot, string>> = {
        action_link: LocalizeText(actionKey),
        member_since_txt: LocalizeText('group.members.since', [ 'date' ], [ member.joinedAt ])
    };
    const updateHoverState = (event: ReactMouseEvent<HTMLDivElement>) =>
    {
        const target = event.target as HTMLElement;

        setActionHovering(!!target.closest('[data-habbo-node-name="action_link_region"]'));
    };
    const clearHoverState = (event: ReactMouseEvent<HTMLDivElement>) =>
    {
        if(event.currentTarget.contains(event.relatedTarget as Node)) return;

        setActionHovering(false);
        setRemoveState('off');
    };
    const onAction = (name: string, event: ReactMouseEvent<HTMLElement>) =>
    {
        if(name === 'remove_region')
        {
            event.stopPropagation();

            if(member.rank === GroupRank.REQUESTED)
            {
                SendMessageComposer(new GroupMembershipDeclineComposer(data.groupId, member.id));
                onRefresh();
            }
            else onKick(member);

            return;
        }

        if(name !== 'action_link_region') return;

        event.stopPropagation();
        if(!actionEnabled) return;

        if(isAdmin) SendMessageComposer(new GroupAdminTakeComposer(data.groupId, member.id));
        else if(member.rank === GroupRank.REQUESTED) SendMessageComposer(new GroupMembershipAcceptComposer(data.groupId, member.id));
        else SendMessageComposer(new GroupAdminGiveComposer(data.groupId, member.id));

        onRefresh();
    };

    return <div className="group-members-entry" onMouseOver={ updateHoverState } onMouseOut={ clearHoverState } onClick={ () => GetUserProfile(member.id) }>
        <MemberEntryView slots={ slots } visibility={ visibility } captions={ captions } onAction={ onAction } />
    </div>;
};

export const GroupMembersView: FC = () =>
{
    const [ groupId, setGroupId ] = useState(-1);
    const [ membersData, setMembersData ] = useState<GroupMembersParser>(null);
    const [ levelId, setLevelId ] = useState(0);
    const [ searchQuery, setSearchQuery ] = useState('');
    const [ pageInput, setPageInput ] = useState('1');
    const [ searching, setSearching ] = useState(false);
    const [ confirmation, setConfirmation ] = useState<KickConfirmationState>(null);
    const [ pendingKick, setPendingKick ] = useState<{ groupId: number; userId: number; userName: string }>(null);
    const [ alert, setAlert ] = useState<DialogState>(null);
    const [ membersRevision, setMembersRevision ] = useState(0);
    const openGroupIdRef = useRef(-1);
    const lastRequestAtRef = useRef(0);
    const requestMembers = useCallback((page: number, query = searchQuery, level = levelId, bypassRateLimit = false) =>
    {
        if(groupId < 0) return;

        const now = Date.now();

        if(!bypassRateLimit && (now - lastRequestAtRef.current < REQUEST_RATE_LIMIT)) return;

        lastRequestAtRef.current = now;
        setSearching(true);
        SendMessageComposer(new GroupMembersComposer(groupId, page, query, level));
    }, [ groupId, levelId, searchQuery ]);
    const close = useCallback(() =>
    {
        openGroupIdRef.current = -1;
        setGroupId(-1);
        setMembersData(null);
        setSearching(false);
        setPendingKick(null);
        setConfirmation(null);
    }, []);

    useMessageEvent<GroupMembersEvent>(GroupMembersEvent, event =>
    {
        const parser = event.getParser();

        if(parser.groupId !== openGroupIdRef.current) return;

        setMembersData(parser);
        setMembersRevision(current => current + 1);
        setLevelId(parser.level >= 0 && parser.level <= (parser.admin ? 2 : 1) ? parser.level : 0);
        setSearchQuery(parser.query || '');
        setPageInput(String(parser.pageIndex + 1));
        setSearching(false);
    });

    useMessageEvent<GroupConfirmMemberRemoveEvent>(GroupConfirmMemberRemoveEvent, event =>
    {
        const parser = event.getParser();

        if(!pendingKick || parser.userId !== pendingKick.userId) return;

        const hasFurniture = parser.furnitureCount > 0;

        setConfirmation({
            groupId: pendingKick.groupId,
            userId: pendingKick.userId,
            title: LocalizeText('group.kickconfirm.title'),
            description: LocalizeText(hasFurniture ? 'group.kickconfirm.desc' : 'group.kickconfirm_nofurni.desc', hasFurniture ? [ 'amount', 'user' ] : [ 'user' ], hasFurniture ? [ parser.furnitureCount.toString(), pendingKick.userName ] : [ pendingKick.userName ])
        });
    });

    useMessageEvent<GuildMemberMgmtFailedMessageEvent>(GuildMemberMgmtFailedMessageEvent, event =>
    {
        const parser = event.getParser();

        setAlert({
            title: LocalizeText('group.membermgmt.fail.title'),
            description: LocalizeText(`group.membermgmt.fail.${ parser.reason }`)
        });

        if(parser.guildId === openGroupIdRef.current && membersData) requestMembers(membersData.pageIndex, undefined, undefined, true);
    });

    useMessageEvent<GroupMembershipRequestedMessageEvent>(GroupMembershipRequestedMessageEvent, event =>
    {
        const parser = event.getParser();

        if(parser.groupId === openGroupIdRef.current && membersData) requestMembers(membersData.pageIndex, undefined, undefined, true);
    });

    useEffect(() =>
    {
        if(groupId < 0 || !membersData || searchQuery === (membersData.query || '')) return;

        setSearching(true);
        const timeout = window.setTimeout(() => requestMembers(0, searchQuery), SEARCH_DELAY);

        return () => window.clearTimeout(timeout);
    }, [ groupId, membersData, requestMembers, searchQuery ]);

    useEffect(() =>
    {
        const linkTracker: ILinkEventTracker = {
            linkReceived: (url: string) =>
            {
                const parts = url.split('/');
                const nextGroupId = Number(parts[1]);
                const requestedLevel = Number(parts[2]);
                const nextLevel = Number.isFinite(requestedLevel) ? requestedLevel : 3;

                if(!Number.isFinite(nextGroupId) || nextGroupId <= 0) return;

                if(openGroupIdRef.current === nextGroupId)
                {
                    close();
                    return;
                }

                openGroupIdRef.current = nextGroupId;
                lastRequestAtRef.current = Date.now();
                setGroupId(nextGroupId);
                setLevelId(nextLevel);
                setSearchQuery('');
                setMembersData(null);
                setSearching(true);
                SendMessageComposer(new GroupMembersComposer(nextGroupId, 0, '', nextLevel));
            },
            eventUrlPrefix: 'group-members/'
        };

        AddEventLinkTracker(linkTracker);

        return () => RemoveLinkEventTracker(linkTracker);
    }, [ close ]);

    const totalPages = membersData ? Math.max(1, Math.ceil(membersData.totalMembersCount / membersData.pageSize)) : 1;
    const searchOptions = [
        { value: 0, label: LocalizeText('group.members.search.all') },
        { value: 1, label: LocalizeText('group.members.search.admins') },
        ...(membersData?.admin ? [ { value: 2, label: LocalizeText('group.members.search.pending') } ] : [])
    ];
    const navigateToInputPage = () =>
    {
        const requested = Number(pageInput);
        const page = Math.max(1, Math.min(Number.isFinite(requested) ? Math.trunc(requested) : 1, totalPages));

        setPageInput(String(page));
        requestMembers(page - 1);
    };
    const pageInfo = LocalizeText('group.members.pageinfo');
    const pageParts = pageInfo.split('%page%');
    const captions: Partial<Record<GroupInfoWindowViewSlot, string>> = membersData ? {
        groups_info_window: LocalizeText('group.members.title', [ 'groupName' ], [ membersData.groupTitle ]),
        pagina_text_start: pageParts.length === 2 ? pageParts[0].replace('%amount%', String(membersData.totalMembersCount)) : '',
        pagina_text_end: pageParts.length === 2 ? pageParts[1].replace('%totalPages%', String(totalPages)) : ''
    } : {};
    const slots: Partial<Record<GroupInfoWindowViewSlot, ReactNode>> = {
        group_logo: membersData ? <div className="group-members-badge"><LayoutBadgeImageView badgeCode={ membersData.badge } isGroup /></div> : null,
        filter_members_input: <SearchInputView value={ searchQuery } placeholder={ LocalizeText('group.members.searchinfo') } onChange={ setSearchQuery } />,
        type_drop_menu: <InventorySelectView family="ubuntu" value={ String(levelId) } options={ searchOptions.map(option => ({ value: String(option.value), label: option.label })) } onChange={ selectedValue =>
        {
            const value = Number(selectedValue);

            setLevelId(value);
            requestMembers(0, searchQuery, value);
        } } />,
        searching_icon: searching ? <LoadingIconView /> : null,
        members_cont: <div className="group-members-grid" key={ `${ membersData?.groupId || groupId }:${ membersData?.level || levelId }:${ membersData?.query || '' }:${ membersData?.pageIndex || 0 }:${ membersRevision }` }>{ membersData && Array.from({ length: membersData.pageSize }, (_, index) =>
        {
            const member = membersData.result[index];

            return member ? <MemberEntry key={ member.id } member={ member } data={ membersData } onRefresh={ () => requestMembers(membersData.pageIndex, undefined, undefined, true) } onKick={ target =>
            {
                setPendingKick({ groupId: membersData.groupId, userId: target.id, userName: target.name });
                SendMessageComposer(new GroupConfirmRemoveMemberComposer(membersData.groupId, target.id));
            } } /> : <div className="group-members-empty-entry" key={ index } />;
        }) }</div>,
        pagina_number_input: <PageInputView value={ pageInput } onChange={ setPageInput } onCommit={ navigateToInputPage } />
    };
    const visibility: Partial<Record<GroupInfoWindowViewSlot, boolean>> = {
        previous_page_button: !!membersData && membersData.pageIndex > 0,
        next_page_button: !!membersData && membersData.pageIndex < totalPages - 1,
        footer_info_txt: false,
        searching_icon: searching
    };

    return <>
        { groupId >= 0 && membersData && <DraggableWindow uniqueKey="nitro-group-members" handleSelector=".group-members-layout .habbo-layout-frame-drag-region">
            <HabboLayoutRuntimeProvider controller={ {
                resizable: false,
                backgroundColors: {
                    filter_members_input: 0xFFFFFFFF,
                    pagina_number_input: 0xFFFFFFFF
                },
                colors: { group_entry_container: 0xFFFFFF },
                textStyles: { action_link: 'u_tool_tip' }
            } }>
                <div className="group-members-xml-controller">
                    <GroupInfoWindowView className="group-members-layout" slots={ slots } captions={ captions } visibility={ visibility } onClose={ close } onAction={ name =>
                    {
                        if(!membersData) return;
                        if(name === 'previous_page_button') requestMembers(membersData.pageIndex - 1);
                        if(name === 'next_page_button') requestMembers(membersData.pageIndex + 1);
                    } } />
                </div>
            </HabboLayoutRuntimeProvider>
        </DraggableWindow> }
        { confirmation && <DraggableWindow uniqueKey="nitro-group-members-confirm" handleSelector=".group-members-confirm-layout .habbo-layout-frame-drag-region">
            <HabboLayoutRuntimeProvider controller={ {
                textColors: { _alert_button_ok: 0x000000 }
            } }>
                <HabboWindowConfirmView
                    className="group-members-confirm-layout"
                    captions={ { _alert_frame: confirmation.title, _alert_description: confirmation.description } as Partial<Record<HabboWindowConfirmViewSlot, string>> }
                    onClose={ () =>
                    {
                        setConfirmation(null);
                        setPendingKick(null);
                    } }
                    onAction={ name =>
                    {
                        if(name === '_alert_button_ok')
                        {
                            SendMessageComposer(new GroupRemoveMemberComposer(confirmation.groupId, confirmation.userId));
                            requestMembers(membersData?.pageIndex || 0, undefined, undefined, true);
                        }

                        if(name === '_alert_button_ok' || name === '_alert_button_cancel')
                        {
                            setConfirmation(null);
                            setPendingKick(null);
                        }
                    } } />
            </HabboLayoutRuntimeProvider>
        </DraggableWindow> }
        { alert && <DraggableWindow uniqueKey="nitro-group-members-alert" handleSelector=".group-members-alert-layout .habbo-layout-frame-drag-region">
            <HabboLayoutRuntimeProvider controller={ {
                textColors: { _alert_button_ok: 0x000000 }
            } }>
                <HabboWindowAlertView
                    className="group-members-alert-layout"
                    captions={ { _alert_frame: alert.title, _alert_summary: alert.description, _alert_button_ok: LocalizeText('generic.ok') } as Partial<Record<HabboWindowAlertViewSlot, string>> }
                    visibility={ { _alert_button_cancel: false, _alert_button_custom: false, _alert_button_ok: true } }
                    onClose={ () => setAlert(null) }
                    onAction={ name => name === '_alert_button_ok' && setAlert(null) } />
            </HabboLayoutRuntimeProvider>
        </DraggableWindow> }
    </>;
};
