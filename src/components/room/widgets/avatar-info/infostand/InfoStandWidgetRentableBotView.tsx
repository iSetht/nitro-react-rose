import { BotRemoveComposer, RoomObjectCategory, RoomObjectOperationType } from '@nitrots/nitro-renderer';
import { FC, ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { AvatarInfoRentableBot, GetRoomEngine, LocalizeText, SendMessageComposer } from '../../../../../api';
import { LayoutAvatarImageView, LayoutBadgeImageView } from '../../../../../common';
import { HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { UserviewTestView as RentableBotView, UserviewTestViewSlot as RentableBotViewSlot } from './UserviewTestViewBot';

interface InfoStandWidgetRentableBotViewProps
{
    avatarInfo: AvatarInfoRentableBot;
    onClose: () => void;
}

type BotButtonName = 'move' | 'rotate' | 'pick';
interface BotButtonGeometry { x: number; y: number; width: number; }

const BUTTON_REGION_IDS: Record<BotButtonName, string> = {
    move: '0.1.3',
    rotate: '0.1.4',
    pick: '0.1.5'
};

export const InfoStandWidgetRentableBotView: FC<InfoStandWidgetRentableBotViewProps> = ({ avatarInfo = null, onClose = null }) =>
{
    const [ handItemTextHeight, setHandItemTextHeight ] = useState(17);
    const [ elementListHeight, setElementListHeight ] = useState(330);
    const [ buttonGeometry, setButtonGeometry ] = useState<Partial<Record<BotButtonName, BotButtonGeometry>>>({});
    const [ buttonListHeight, setButtonListHeight ] = useState(25);
    const panelRef = useRef<HTMLDivElement>();

    const showOwner = !!avatarInfo && avatarInfo.ownerId > -1;
    const showHandItem = !!avatarInfo && avatarInfo.carryItem > 0 && avatarInfo.carryItem < 999999;
    const canMoveOrRotate = !!avatarInfo && showOwner && (avatarInfo.roomControllerLevel >= 1 || avatarInfo.amIOwner || avatarInfo.amIAnyRoomController);
    const canPick = !!avatarInfo && showOwner && (avatarInfo.amIOwner || avatarInfo.amIAnyRoomController);
    const hasButtons = canMoveOrRotate || canPick;
    const handItemCaption = showHandItem
        ? LocalizeText('infostand.text.handitem', [ 'item' ], [ LocalizeText(`handitem${ avatarInfo.carryItem }`) ])
        : '';

    useLayoutEffect(() =>
    {
        const canvas = panelRef.current?.querySelector<HTMLCanvasElement>('[data-habbo-node-name="handitem_text"] canvas');
        const nextHeight = Math.max(1, (canvas?.height || 12) + 5);

        setHandItemTextHeight(current => current === nextHeight ? current : nextHeight);
    }, [ handItemCaption ]);

    useLayoutEffect(() =>
    {
        const list = panelRef.current?.querySelector<HTMLElement>('[data-habbo-node-name="infostand_element_list"]');
        const container = list?.querySelector<HTMLElement>(':scope > .habbo-layout-node-children');

        if(!list || !container) return;

        const children = Array.from(container.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
        const resize = () =>
        {
            const top = list.getBoundingClientRect().top;
            const bottom = children.reduce((value, child) =>
            {
                const rectangle = child.getBoundingClientRect();

                return rectangle.height > 0 ? Math.max(value, rectangle.bottom - top) : value;
            }, 0);

            const nextHeight = Math.max(1, Math.ceil(bottom));

            setElementListHeight(current => current === nextHeight ? current : nextHeight);
        };
        const observer = new ResizeObserver(resize);

        children.forEach(child => observer.observe(child));
        resize();

        return () => observer.disconnect();
    }, [ avatarInfo, handItemTextHeight, showHandItem, showOwner ]);

    useLayoutEffect(() =>
    {
        if(!panelRef.current || !hasButtons) return;

        const visibleNames = ([ 'pick', 'rotate', 'move' ] as BotButtonName[]).filter(name => name === 'pick' ? canPick : canMoveOrRotate);
        const buttons = visibleNames.map(name => ({
            name,
            element: panelRef.current.querySelector<HTMLElement>(`[data-habbo-node-id="${ BUTTON_REGION_IDS[name] }.0"]`)
        })).filter((entry): entry is { name: BotButtonName; element: HTMLElement } => !!entry.element);
        const arrange = () =>
        {
            const next: Partial<Record<BotButtonName, BotButtonGeometry>> = {};
            let available = 250;
            let y = 0;

            for(const { name, element } of buttons)
            {
                const width = Math.ceil(element.getBoundingClientRect().width);

                if((available - width) < 0)
                {
                    available = 250;
                    y += 30;
                }

                next[name] = { x: available - width, y, width };
                available = next[name].x - 5;
            }

            setButtonGeometry(current => JSON.stringify(current) === JSON.stringify(next) ? current : next);
            setButtonListHeight(current => current === y + 25 ? current : y + 25);
        };
        const observer = new ResizeObserver(arrange);

        buttons.forEach(({ element }) => observer.observe(element));
        arrange();

        return () => observer.disconnect();
    }, [ canMoveOrRotate, canPick, hasButtons ]);

    if(!avatarInfo) return null;

    const slots: Partial<Record<RentableBotViewSlot, ReactNode>> = {
        avatar_image: <div className="infostand-xml-avatar"><LayoutAvatarImageView figure={ avatarInfo.figure } direction={ 4 } /></div>,
        badge: avatarInfo.badges[0] ? <LayoutBadgeImageView badgeCode={ avatarInfo.badges[0] } showInfo /> : null,
        home_icon: null
    };
    const panelHeight = elementListHeight + 20;
    const rootWidth = hasButtons ? 250 : 190;
    const rootHeight = panelHeight + (hasButtons ? buttonListHeight + 10 : 0);
    const geometryOverrides: Record<string, { x?: number; y?: number; width?: number; height?: number }> = {
        infostand_element_list: { height: elementListHeight },
        info_border: { x: rootWidth - 190, height: panelHeight },
        handitem_text: { height: handItemTextHeight },
        button_list: { x: 0, width: 250, height: buttonListHeight }
    };

    for(const name of [ 'move', 'rotate', 'pick' ] as BotButtonName[])
    {
        if(buttonGeometry[name]) geometryOverrides[BUTTON_REGION_IDS[name]] = buttonGeometry[name];
    }

    return <div ref={ panelRef } className="infostand-xml-controller-root">
        <HabboLayoutRuntimeProvider controller={ { rootSize: { width: rootWidth, height: rootHeight }, geometryOverrides } }>
            <RentableBotView
                className="nitro-infostand-rentable-bot-layout"
                slots={ slots }
                captions={ {
                    name_text: avatarInfo.name,
                    description_text: avatarInfo.motto || '',
                    owner_text: showOwner ? LocalizeText('infostand.text.botowner', [ 'name' ], [ avatarInfo.ownerName ]) : '',
                    handitem_text: handItemCaption
                } }
                visibility={ {
                    handitem_spacer: showHandItem,
                    handitem_text: showHandItem,
                    owner_text: showOwner,
                    button_list: hasButtons,
                    whisper: false,
                    ignore: false,
                    unignore: false,
                    move: canMoveOrRotate,
                    rotate: canMoveOrRotate,
                    pick: canPick
                } }
                onClose={ onClose }
                onAction={ (name, event) =>
                {
                    if(!event.currentTarget.classList.contains('habbo-layout-node-button')) return;

                    if(name === 'move') GetRoomEngine().processRoomObjectOperation(avatarInfo.roomIndex, RoomObjectCategory.UNIT, RoomObjectOperationType.OBJECT_MOVE);
                    if(name === 'rotate') GetRoomEngine().processRoomObjectOperation(avatarInfo.roomIndex, RoomObjectCategory.UNIT, RoomObjectOperationType.OBJECT_ROTATE_POSITIVE);
                    if(name === 'pick') SendMessageComposer(new BotRemoveComposer(avatarInfo.webID));
                } } />
        </HabboLayoutRuntimeProvider>
    </div>;
}
