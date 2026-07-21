import { FC, ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { AvatarInfoUser, LocalizeText } from '../../../../../api';
import { LayoutAvatarImageView, LayoutBadgeImageView } from '../../../../../common';
import { HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { BotViewView, BotViewViewSlot } from './BotViewView';

interface InfoStandWidgetBotViewProps
{
    avatarInfo: AvatarInfoUser;
    onClose: () => void;
}

export const InfoStandWidgetBotView: FC<InfoStandWidgetBotViewProps> = ({ avatarInfo = null, onClose = null }) =>
{
    const [ mottoHeight, setMottoHeight ] = useState(23);
    const [ handItemHeight, setHandItemHeight ] = useState(17);
    const [ panelHeight, setPanelHeight ] = useState(350);
    const panelRef = useRef<HTMLDivElement>();

    const showHandItem = !!avatarInfo && avatarInfo.carryItem > 0 && avatarInfo.carryItem < 999999;
    const handItemCaption = showHandItem
        ? LocalizeText('infostand.text.handitem', [ 'item' ], [ LocalizeText(`handitem${ avatarInfo.carryItem }`) ])
        : '';

    useLayoutEffect(() =>
    {
        if(!panelRef.current) return;

        const mottoCanvas = panelRef.current.querySelector<HTMLCanvasElement>('[data-habbo-node-name="motto_text"] canvas');
        const handItemCanvas = panelRef.current.querySelector<HTMLCanvasElement>('[data-habbo-node-name="handitem_txt"] canvas');
        const nextMottoHeight = Math.max(23, Math.min(50, (mottoCanvas?.height || 18) + 5));
        const nextHandItemHeight = Math.max(1, (handItemCanvas?.height || 12) + 5);

        setMottoHeight(current => current === nextMottoHeight ? current : nextMottoHeight);
        setHandItemHeight(current => current === nextHandItemHeight ? current : nextHandItemHeight);
    }, [ avatarInfo?.motto, handItemCaption ]);

    useLayoutEffect(() =>
    {
        const list = panelRef.current?.querySelector<HTMLElement>('[data-habbo-node-name="infostand_element_list"]');

        if(!list) return;

        const resize = () => setPanelHeight(Math.ceil(list.getBoundingClientRect().height) + 20);
        const observer = new ResizeObserver(resize);

        resize();
        observer.observe(list);

        return () => observer.disconnect();
    }, [ avatarInfo, mottoHeight, handItemHeight, showHandItem ]);

    if(!avatarInfo) return null;

    const badgeSlot = (index: number) => avatarInfo.badges[index]
        ? <LayoutBadgeImageView badgeCode={ avatarInfo.badges[index] } showInfo />
        : null;
    const slots: Partial<Record<BotViewViewSlot, ReactNode>> = {
        avatar_image: <div className="infostand-xml-avatar"><LayoutAvatarImageView figure={ avatarInfo.figure } direction={ 4 } /></div>,
        badge_0: badgeSlot(0),
        badge_1: badgeSlot(1),
        badge_2: badgeSlot(2),
        badge_3: badgeSlot(3),
        badge_4: badgeSlot(4),
        badge_group: null
    };
    const runtimeController = {
        rootSize: { width: 190, height: panelHeight },
        geometryOverrides: {
            info_border: { height: panelHeight },
            motto_container: { height: mottoHeight + 3 },
            motto_text: { height: mottoHeight },
            handitem_txt: { height: handItemHeight }
        }
    };

    return <div ref={ panelRef } className="infostand-xml-controller-root">
        <HabboLayoutRuntimeProvider controller={ runtimeController }>
            <BotViewView
                className="nitro-infostand-bot-layout"
                slots={ slots }
                captions={ {
                    name_text: avatarInfo.name,
                    motto_text: avatarInfo.motto || ' ',
                    handitem_txt: handItemCaption
                } }
                visibility={ {
                    handitem_spacer: showHandItem,
                    handitem_txt: showHandItem
                } }
                onClose={ onClose } />
        </HabboLayoutRuntimeProvider>
    </div>;
}
