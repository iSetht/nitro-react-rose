import { FindFriendsProcessResultEvent, FindNewFriendsMessageComposer, FriendNotificationEvent } from '@nitrots/nitro-renderer';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CreateLinkEvent, LocalizeText, MessengerFriend, MessengerIconState, OpenMessengerChat, SendMessageComposer } from '../../../../api';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useMessageEvent, useNotification } from '../../../../hooks';
import { NewItemsCounterView } from '../../../toolbar/layouts/NewItemsCounterView';
import { EntityView } from '../../layouts/EntityView';
import { NewBarView } from '../../layouts/NewBarView';
import { FriendBarItemView, FriendBarNotification } from './FriendBarItemView';

const TAB_WIDTH = 127;
const TAB_SPACING = 3;
const TOOL_WIDTH = 150;
const LEFT_ARROW_WIDTH = 28;
const RIGHT_ARROW_WIDTH = 29;
const COLLAPSE_WIDTH = 15;
const COLLAPSED_WIDTH = 150;

interface FriendsBarViewProps
{
    onlineFriends: MessengerFriend[];
    requestCount: number;
    iconState: number;
}

export const FriendBarView: FC<FriendsBarViewProps> = ({ onlineFriends, requestCount, iconState }) =>
{
    const hostRef = useRef<HTMLDivElement>();
    const [ availableWidth, setAvailableWidth ] = useState(window.innerWidth);
    const [ collapsed, setCollapsed ] = useState(() => window.localStorage.getItem('nitro.friendbar.collapsed') === 'true');
    const [ messengerFrame, setMessengerFrame ] = useState(1);
    const [ indexOffset, setIndexOffset ] = useState(0);
    const [ selectedKey, setSelectedKey ] = useState<string>(null);
    const [ notifications, setNotifications ] = useState<Record<number, FriendBarNotification[]>>({});
    const { simpleAlert = null } = useNotification();

    useMessageEvent<FindFriendsProcessResultEvent>(FindFriendsProcessResultEvent, event =>
    {
        const success = event.getParser().success;

        simpleAlert(
            LocalizeText(success ? 'friendbar.find.success.text' : 'friendbar.find.error.text'),
            null,
            null,
            null,
            LocalizeText(success ? 'friendbar.find.success.title' : 'friendbar.find.error.title'));
    });

    useMessageEvent<FriendNotificationEvent>(FriendNotificationEvent, event =>
    {
        const parser = event.getParser();

        setNotifications(previous =>
        {
            const next = { ...previous };
            const current = [ ...(next[parser.avatarId] || []) ];

            if(parser.typeCode === 4)
            {
                next[parser.avatarId] = current.filter(notification => notification.typeCode !== 3);
                return next;
            }

            const notification: FriendBarNotification = {
                typeCode: parser.typeCode,
                message: parser.message,
                viewOnce: parser.typeCode !== 3
            };
            const index = current.findIndex(value => value.typeCode === parser.typeCode);

            if(index >= 0) current[index] = notification;
            else current.push(notification);

            next[parser.avatarId] = current;

            return next;
        });
    });

    useEffect(() =>
    {
        const host = hostRef.current?.parentElement;

        if(!host) return;

        const update = () => setAvailableWidth(host.clientWidth || window.innerWidth);
        const observer = new ResizeObserver(update);

        observer.observe(host);
        update();

        return () => observer.disconnect();
    }, []);

    useEffect(() =>
    {
        if(iconState !== MessengerIconState.UNREAD)
        {
            setMessengerFrame(1);
            return;
        }

        const interval = window.setInterval(() => setMessengerFrame(current => current === 1 ? 2 : 1), 500);

        return () => window.clearInterval(interval);
    }, [ iconState ]);

    const maxVisible = Math.max(1, Math.floor((availableWidth - TOOL_WIDTH - 16) / (TAB_WIDTH + TAB_SPACING)));
    const findTabCount = Math.min(maxVisible, Math.max(1, 3 - onlineFriends.length));
    const entries = useMemo(() => [
        ...onlineFriends.map(friend => ({ key: `friend-${ friend.id }`, friend })),
        ...Array.from({ length: findTabCount }, (_, index) => ({ key: `find-${ index }`, friend: null as MessengerFriend }))
    ], [ findTabCount, onlineFriends ]);
    const visibleCount = Math.min(maxVisible, entries.length);
    const paged = entries.length > visibleCount;
    const visibleEntries = entries.slice(indexOffset, indexOffset + visibleCount);
    const listWidth = (visibleCount * TAB_WIDTH) + (Math.max(0, visibleCount - 1) * TAB_SPACING);
    const listX = TOOL_WIDTH + (paged ? LEFT_ARROW_WIDTH : 0);
    const expandedWidth = TOOL_WIDTH + (paged ? LEFT_ARROW_WIDTH : 0) + listWidth + (paged ? RIGHT_ARROW_WIDTH : 0) + COLLAPSE_WIDTH;
    const visibleBarWidth = collapsed ? COLLAPSED_WIDTH : expandedWidth;

    useEffect(() =>
    {
        const maximumOffset = Math.max(0, entries.length - visibleCount);

        if(indexOffset > maximumOffset) setIndexOffset(maximumOffset);
    }, [ entries.length, indexOffset, visibleCount ]);

    const deselect = useCallback(() =>
    {
        if(selectedKey?.startsWith('friend-'))
        {
            const friendId = Number(selectedKey.slice(7));

            setNotifications(previous => ({
                ...previous,
                [friendId]: (previous[friendId] || []).filter(notification => !notification.viewOnce)
            }));
        }

        setSelectedKey(null);
    }, [ selectedKey ]);

    useEffect(() =>
    {
        const onDocumentClick = () => deselect();

        document.addEventListener('click', onDocumentClick);

        return () => document.removeEventListener('click', onDocumentClick);
    }, [ deselect ]);

    const list = <div className="xml-friend-bar-list" onClick={ event => event.stopPropagation() }>
        { visibleEntries.map(entry => entry.friend
            ? <FriendBarItemView
                key={ entry.key }
                friend={ entry.friend }
                selected={ selectedKey === entry.key }
                notifications={ notifications[entry.friend.id] || [] }
                onSelect={ () => setSelectedKey(entry.key) }
                onDeselect={ deselect } />
            : <FindFriendsTab
                key={ entry.key }
                selected={ selectedKey === entry.key }
                onSelect={ () => setSelectedKey(entry.key) }
                onDeselect={ deselect } />) }
    </div>;
    const controller = {
        rootSize: { width: expandedWidth, height: 48 },
        geometryOverrides: {
            border: { width: expandedWidth },
            friendtools: { x: 0 },
            button_left_page: { x: TOOL_WIDTH },
            list: { x: listX, width: listWidth },
            button_right_page: { x: listX + listWidth },
            collapse_right: { x: expandedWidth - COLLAPSE_WIDTH }
        },
        enabled: {
            button_left_page: indexOffset > 0,
            button_right_page: indexOffset + visibleCount < entries.length
        },
        blends: {
            button_left_page: indexOffset > 0 ? 1 : .2,
            button_right_page: indexOffset + visibleCount < entries.length ? 1 : .2
        },
        appendedSlots: {
            list,
            icon_all_friends: requestCount > 0
                ? <NewItemsCounterView className="xml-friend-request-counter" captions={ { count: String(requestCount) } } />
                : null
        }
    };

    const onAction = (name: string) =>
    {
        switch(name)
        {
            case 'collapse_left': window.localStorage.setItem('nitro.friendbar.collapsed', 'false'); setCollapsed(false); return;
            case 'collapse_right': window.localStorage.setItem('nitro.friendbar.collapsed', 'true'); setCollapsed(true); deselect(); return;
            case 'icon_all_friends': CreateLinkEvent('friends/toggle'); return;
            case 'icon_find_friends': CreateLinkEvent('friends/show'); return;
            case 'icon_messenger': OpenMessengerChat(); return;
            case 'button_left_page': if(indexOffset > 0) setIndexOffset(Math.max(0, indexOffset - visibleCount)); return;
            case 'button_right_page': if(indexOffset + visibleCount < entries.length) setIndexOffset(Math.min(entries.length - visibleCount, indexOffset + visibleCount)); return;
            case 'border': deselect(); return;
        }
    };

    return <div ref={ hostRef } className={ `xml-friend-bar ${ collapsed ? 'is-collapsed' : '' }` } style={ { width: visibleBarWidth } } onClick={ event => event.stopPropagation() }>
        <HabboLayoutRuntimeProvider controller={ controller }>
            <NewBarView
                visibility={ {
                    collapse_left: collapsed,
                    collapse_right: !collapsed,
                    line: !collapsed,
                    button_left_page: !collapsed && paged,
                    button_right_page: !collapsed && paged,
                    icon_messenger: iconState !== MessengerIconState.HIDDEN,
                    icon: iconState !== MessengerIconState.UNREAD,
                    icon_1: iconState === MessengerIconState.UNREAD && messengerFrame === 1,
                    icon_2: iconState === MessengerIconState.UNREAD && messengerFrame === 2
                } }
                onAction={ onAction } />
        </HabboLayoutRuntimeProvider>
    </div>;
};

const FindFriendsTab: FC<{ selected: boolean; onSelect: () => void; onDeselect: () => void }> = ({ selected, onSelect, onDeselect }) =>
{
    const height = selected ? 164 : 36;
    const controller = {
        rootSize: { width: 127, height },
        geometryOverrides: {
            frame: { height },
            tab_content: { height: selected ? 140 : 31 }
        },
        colors: { frame: selected ? 9560569 : 8374494 },
        hoverColors: { header: 9560569 },
        textStyles: { title: 'preset:headline_medium', text: 'preset:u_regular' }
    };

    return <div className={ `xml-friend-find-tab ${ selected ? 'is-selected' : '' }` } style={ { height } }>
        <HabboLayoutRuntimeProvider controller={ controller }>
            <EntityView
                slots={ { icon: <HabboBitmapView assetName="find_friends_icon_png" stretchedX={ false } stretchedY={ false } /> } }
                visibility={ { text: selected, spacer: selected, button: selected } }
                onAction={ (name, event) =>
                {
                    if(name === 'header')
                    {
                        event.stopPropagation();
                        selected ? onDeselect() : onSelect();
                    }
                    if(name === 'button')
                    {
                        event.stopPropagation();
                        SendMessageComposer(new FindNewFriendsMessageComposer());
                        onDeselect();
                    }
                } } />
        </HabboLayoutRuntimeProvider>
    </div>;
};
