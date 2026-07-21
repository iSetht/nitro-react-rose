import { AvatarScaleType, AvatarSetType, TextureUtils } from '@nitrots/nitro-renderer';
import { MouseEvent as ReactMouseEvent, FC, useEffect, useMemo, useRef, useState } from 'react';
import { GetAvatarRenderManager, GetUserProfile, LocalizeBadgeName, LocalizeText, MessengerFriend, OpenMessengerChat } from '../../../../api';
import { LayoutBadgeImageView } from '../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useFriends } from '../../../../hooks';
import { FacebookView } from '../../layouts/FacebookView';
import { MessageView } from '../../layouts/MessageView';
import { NewControlsView } from '../../layouts/NewControlsView';
import { NewFriendEntityView } from '../../layouts/NewFriendEntityView';

export interface FriendBarNotification
{
    typeCode: number;
    message: string;
    viewOnce: boolean;
}

interface FriendBarItemViewProps
{
    friend: MessengerFriend;
    selected: boolean;
    notifications: FriendBarNotification[];
    onSelect: () => void;
    onDeselect: () => void;
}

const notificationText = (notification: FriendBarNotification) =>
{
    switch(notification.typeCode)
    {
        case 0: return { title: LocalizeText('friendbar.notify.event'), message: notification.message };
        case 1: return { title: LocalizeText('friendbar.notify.achievement'), message: LocalizeBadgeName(notification.message) };
        case 2: return { title: LocalizeText('friendbar.notify.quest'), message: LocalizeText(`quests.${ notification.message }.name`) };
        case 3: return { title: LocalizeText('friendbar.notify.game'), message: LocalizeText(`gamecenter.${ notification.message }.name`) };
        default: return { title: '', message: notification.message || '' };
    }
};

const FriendBarAvatarView: FC<{ figure: string }> = ({ figure }) =>
{
    const canvasRef = useRef<HTMLCanvasElement>();
    const [ revision, setRevision ] = useState(0);

    useEffect(() =>
    {
        const canvas = canvasRef.current;

        if(!canvas || !figure) return;

        let disposed = false;
        const avatar = GetAvatarRenderManager().createAvatarImage(figure, AvatarScaleType.LARGE, null, {
            resetFigure: () => !disposed && setRevision(value => value + 1),
            dispose: () => undefined,
            disposed: false
        }, null);

        if(!avatar) return () => void (disposed = true);

        avatar.setDirection(AvatarSetType.HEAD, 2);

        const texture = avatar.getImage(AvatarSetType.HEAD, true, 1);
        const source = texture ? TextureUtils.generateCanvas(texture) : null;
        const context = canvas.getContext('2d');

        context.clearRect(0, 0, 50, 50);
        context.imageSmoothingEnabled = false;
        if(source) context.drawImage(source, 21, 28, 50, 50, 0, 0, 50, 50);

        avatar.dispose();

        return () => void (disposed = true);
    }, [ figure, revision ]);

    return <canvas ref={ canvasRef } className="xml-friend-avatar" width={ 50 } height={ 50 } />;
};

export const FriendBarItemView: FC<FriendBarItemViewProps> = ({ friend, selected, notifications, onSelect, onDeselect }) =>
{
    const { followFriend = null } = useFriends();
    const gameNotification = notifications.find(notification => notification.typeCode === 3);
    const piecesHeight = 35 + (friend.realName ? 19 : 0) + (notifications.length * 37) + 35;
    const height = selected ? Math.max(36, piecesHeight) : 36;
    const controller = useMemo(() => ({
        rootSize: { width: 127, height },
        geometryOverrides: {
            frame: { y: 0, height },
            pieces: { height: Math.max(35, height - 1) },
            canvas: { x: -1, y: 9, width: 50, height: 50 }
        },
        textStyles: { name: 'preset:u_bold' },
        colors: { frame: selected ? 13891476 : 10338138 },
        appendedSlots: {
            pieces: selected ? <div className="xml-friend-entity-runtime-pieces">
                { friend.realName && <FacebookView captions={ { name: friend.realName } } slots={ { icon: <HabboBitmapView assetName="fb_icon_small_png" stretchedX={ false } stretchedY={ false } /> } } /> }
                { notifications.map(notification =>
                {
                    const text = notificationText(notification);

                    return <MessageView key={ notification.typeCode } captions={ { title: text.title, message: text.message } } />;
                }) }
                <NewControlsView
                    visibility={ { btn_visit: friend.followingAllowed && !gameNotification } }
                    onAction={ (name, event) =>
                    {
                        switch(name)
                        {
                            case 'btn_chat': event.stopPropagation(); OpenMessengerChat(friend.id); onDeselect(); return;
                            case 'btn_visit': event.stopPropagation(); followFriend(friend); onDeselect(); return;
                            case 'button_profile': event.stopPropagation(); GetUserProfile(friend.id); onDeselect(); return;
                        }
                    } } />
            </div> : null,
            icons: notifications.length ? <div className="xml-friend-notification-icons">
                { notifications.map(notification => <HabboBitmapView
                    key={ notification.typeCode }
                    assetName={ notification.typeCode === 3 ? 'game_center_snowball_notification_icon' : 'friend_bar_event_notification_icon' }
                    stretchedX={ false }
                    stretchedY={ false } />) }
            </div> : null
        },
        interactive: { frame: true }
    }), [ followFriend, friend, gameNotification, height, notifications, onDeselect, selected ]);

    const onAction = (name: string, event: ReactMouseEvent<HTMLElement>) =>
    {
        if(name === 'region_profile')
        {
            event.stopPropagation();
            GetUserProfile(friend.id);
            onDeselect();
            return;
        }

        if((name === 'header') || (name === 'frame'))
        {
            event.stopPropagation();
            selected ? onDeselect() : onSelect();
        }
    };

    return <div className={ `xml-friend-entity-tab ${ selected ? 'is-selected' : '' }` } style={ { height } }>
        <HabboLayoutRuntimeProvider controller={ controller }>
            <NewFriendEntityView
                captions={ { name: friend.name } }
                slots={ {
                    canvas: friend.id > 0
                        ? <FriendBarAvatarView figure={ friend.figure } />
                        : <LayoutBadgeImageView className="xml-friend-group-badge" isGroup badgeCode={ friend.figure } />
                } }
                visibility={ { bubble: false } }
                onAction={ onAction } />
        </HabboLayoutRuntimeProvider>
    </div>;
};
