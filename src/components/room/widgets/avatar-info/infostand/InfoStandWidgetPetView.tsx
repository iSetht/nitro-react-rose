import { PetRespectComposer, PetType, RoomObjectCategory, RoomObjectOperationType } from '@nitrots/nitro-renderer';
import { CSSProperties, FC, ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AvatarInfoPet, ConvertSeconds, CreateLinkEvent, GetConfiguration, GetRoomEngine, LocalizeText, SendMessageComposer } from '../../../../../api';
import { LayoutCounterTimeView, LayoutPetImageView, LayoutRarityLevelView } from '../../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { useRoom, useSessionInfo } from '../../../../../hooks';
import { PetViewView, PetViewViewSlot } from './PetViewView';

interface InfoStandWidgetPetViewProps { avatarInfo: AvatarInfoPet; onClose: () => void; }
type PetButtonName = 'pick' | 'train' | 'buy_food' | 'petrespect' | 'pettreat' | 'kick' | 'rotate' | 'move';
interface PetButtonGeometry { x: number; y: number; width: number; }

const PET_BUTTONS: { region: PetButtonName; id: string }[] = [
    { region: 'pick', id: '0.1.0' }, { region: 'train', id: '0.1.1' }, { region: 'buy_food', id: '0.1.2' },
    { region: 'petrespect', id: '0.1.3' }, { region: 'pettreat', id: '0.1.4' }, { region: 'kick', id: '0.1.5' },
    { region: 'rotate', id: '0.1.6' }, { region: 'move', id: '0.1.7' }
];
const assetSlot = (assetName: string) => <HabboBitmapView assetName={ assetName } alt="" stretchedX={ false } stretchedY={ false } pivotPoint="center" />;
const colorHex = (color: number) => `#${ color.toString(16).padStart(6, '0') }`;

const PetStatusBar: FC<{ value: number; maximum: number; contentColor: number; highlightColor: number }> = ({ value, maximum, contentColor, highlightColor }) =>
{
    const width = Math.max(0, Math.min(1, value / Math.max(1, maximum))) * 160;
    const base: CSSProperties = { position: 'absolute', left: 1, width };

    return <div className="pet-xml-status-bar"><div className="pet-xml-status-background" />
        <div style={ { ...base, top: 5, height: 10, backgroundColor: colorHex(contentColor) } } />
        <div style={ { ...base, top: 1, height: 4, backgroundColor: colorHex(highlightColor) } } /></div>;
}

const skillLevelIndex = (level: number, thresholds: number[]) => (thresholds || []).reduce((index, threshold) => threshold > 0 && level >= threshold ? index + 1 : index, 0);
const formattedDuration = (seconds: number) => ConvertSeconds(Math.max(0, seconds)).split(':').slice(-3).join(':');

export const InfoStandWidgetPetView: FC<InfoStandWidgetPetViewProps> = ({ avatarInfo = null, onClose = null }) =>
{
    const [ remainingGrowTime, setRemainingGrowTime ] = useState(0);
    const [ remainingTimeToLive, setRemainingTimeToLive ] = useState(0);
    const [ elementListHeight, setElementListHeight ] = useState(270);
    const [ buttonGeometry, setButtonGeometry ] = useState<Partial<Record<PetButtonName, PetButtonGeometry>>>({});
    const [ buttonListHeight, setButtonListHeight ] = useState(25);
    const panelRef = useRef<HTMLDivElement>();
    const { roomSession = null } = useRoom();
    const { petRespectRemaining = 0, respectPet = null } = useSessionInfo();

    useEffect(() =>
    {
        setRemainingGrowTime(avatarInfo?.remainingGrowTime || 0);
        setRemainingTimeToLive(avatarInfo?.remainingTimeToLive || 0);
    }, [ avatarInfo ]);

    useEffect(() =>
    {
        if(!avatarInfo || avatarInfo.petType !== PetType.MONSTERPLANT || avatarInfo.dead) return;
        const interval = window.setInterval(() =>
        {
            setRemainingGrowTime(value => Math.max(0, value - 1)); setRemainingTimeToLive(value => Math.max(0, value - 1));
        }, 1000);

        return () => window.clearInterval(interval);
    }, [ avatarInfo ]);

    const isMonsterPlant = avatarInfo?.petType === PetType.MONSTERPLANT;
    const showSpecialSkill = !!avatarInfo && GetConfiguration<boolean>('pet.enhancements.enabled', false) && avatarInfo.petType === 15;
    const canMovePlant = !!avatarInfo && isMonsterPlant && (avatarInfo.isOwner || roomSession?.isRoomOwner || (roomSession?.controllerLevel || 0) >= 1);
    const showTreat = !!avatarInfo && isMonsterPlant && avatarInfo.energy > 0 && (avatarInfo.energy / Math.max(1, avatarInfo.maximumEnergy)) < 0.98;
    const buttonVisibility = useMemo<Record<PetButtonName, boolean>>(() => ({
        pick: !!avatarInfo && (isMonsterPlant ? avatarInfo.canRemovePet : avatarInfo.isOwner), train: !!avatarInfo && !isMonsterPlant && avatarInfo.isOwner,
        buy_food: !!avatarInfo && !isMonsterPlant, petrespect: !!avatarInfo && !isMonsterPlant && petRespectRemaining > 0, pettreat: showTreat,
        kick: !!avatarInfo && !isMonsterPlant && avatarInfo.canRemovePet, rotate: canMovePlant, move: canMovePlant
    }), [ avatarInfo, canMovePlant, isMonsterPlant, petRespectRemaining, showTreat ]);
    const hasButtons = Object.values(buttonVisibility).some(Boolean);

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
                const rect = child.getBoundingClientRect(); return rect.height > 0 ? Math.max(value, rect.bottom - top) : value;
            }, 0);
            const height = Math.max(1, Math.ceil(bottom));
            setElementListHeight(current => current === height ? current : height);
        };
        const observer = new ResizeObserver(resize);
        children.forEach(child => observer.observe(child)); resize();
        return () => observer.disconnect();
    }, [ avatarInfo, isMonsterPlant, showSpecialSkill ]);

    useLayoutEffect(() =>
    {
        if(!panelRef.current || !hasButtons) return;
        const buttons = PET_BUTTONS.filter(item => buttonVisibility[item.region]).map(item => ({ ...item, element: panelRef.current.querySelector<HTMLElement>(`[data-habbo-node-id="${ item.id }.0"]`) })).filter((item): item is typeof item & { element: HTMLElement } => !!item.element);
        const arrange = () =>
        {
            const next: Partial<Record<PetButtonName, PetButtonGeometry>> = {};
            let available = 250, y = 0;
            for(const item of buttons)
            {
                const width = Math.ceil(item.element.getBoundingClientRect().width);
                if((available - width) < 0)
                {
                    available = 250; y += 30;
                }
                next[item.region] = { x: available - width, y, width };
                available = next[item.region].x - 5;
            }
            setButtonGeometry(current => JSON.stringify(current) === JSON.stringify(next) ? current : next);
            setButtonListHeight(current => current === y + 25 ? current : y + 25);
        };
        const observer = new ResizeObserver(arrange);
        buttons.forEach(item => observer.observe(item.element)); arrange();
        return () => observer.disconnect();
    }, [ buttonVisibility, hasButtons ]);

    if(!avatarInfo) return null;
    const bar = (value: number, maximum: number, contentColor: number, highlightColor: number) => <PetStatusBar value={ value } maximum={ maximum } contentColor={ contentColor } highlightColor={ highlightColor } />;
    const time = ConvertSeconds(remainingGrowTime).split(':');
    const slots: Partial<Record<PetViewViewSlot, ReactNode>> = {
        avatar_image: <div className="pet-xml-avatar"><LayoutPetImageView figure={ avatarInfo.petFigure } posture={ avatarInfo.posture } direction={ 4 } /></div>,
        petrespect_icon: assetSlot('icon_petrespect'), status_happiness_icon: assetSlot('icon_pet_happiness'), status_experience_icon: assetSlot('icon_pet_experience'),
        status_energy_icon: assetSlot('icon_pet_energy'), status_wellbeing_icon: assetSlot('icon_pet_wellbeing'),
        skill_level_indicator: assetSlot(`pet_skill_level_${ skillLevelIndex(avatarInfo.level, avatarInfo.skillTresholds) }`),
        status_happiness_bitmap: bar(avatarInfo.happyness, avatarInfo.maximumHappyness, 39616, 2085362),
        status_experience_bitmap: bar(avatarInfo.experience, avatarInfo.levelExperienceGoal, 8734654, 10513106),
        status_energy_bitmap: bar(avatarInfo.energy, avatarInfo.maximumEnergy, 6200576, 9094430),
        status_wellbeing_bitmap: bar(remainingTimeToLive, avatarInfo.maximumTimeToLive, 6200576, 9094430),
        growth_status_widget: remainingGrowTime > 0 ? <LayoutCounterTimeView day={ time[0] } hour={ time[1] } minutes={ time[2] } seconds={ time[3] } /> : null,
        rarity_item_overlay_widget: avatarInfo.rarityLevel >= 0 ? <LayoutRarityLevelView level={ avatarInfo.rarityLevel } /> : null
    };
    const panelHeight = elementListHeight + 20, rootWidth = hasButtons ? 250 : 190, rootHeight = panelHeight + (hasButtons ? buttonListHeight + 10 : 0);
    const geometry: Record<string, { x?: number; y?: number; width?: number; height?: number }> = {
        infostand_element_list: { height: elementListHeight }, info_border: { x: rootWidth - 190, height: panelHeight }, button_list: { x: 0, width: 250, height: buttonListHeight }
    };
    PET_BUTTONS.forEach(item =>
    {
        if(buttonGeometry[item.region]) geometry[item.id] = buttonGeometry[item.region];
    });

    return <div ref={ panelRef } className="infostand-xml-controller-root"><HabboLayoutRuntimeProvider controller={ { rootSize: { width: rootWidth, height: rootHeight }, geometryOverrides: geometry } }><PetViewView className="nitro-infostand-pet-layout" slots={ slots }
        captions={ {
            name_text: avatarInfo.name, breed_text: LocalizeText(`pet.breed.${ avatarInfo.petType }.${ avatarInfo.petBreed }`),
            level_text: LocalizeText('pet.level', [ 'level', 'maxlevel' ], [ avatarInfo.level.toString(), avatarInfo.maximumLevel.toString() ]),
            status_skill_text: LocalizeText(`infostand.pet.text.skill.${ avatarInfo.petType }`), status_happiness_value_text: `${ avatarInfo.happyness }/${ avatarInfo.maximumHappyness }`,
            status_experience_value_text: `${ avatarInfo.experience }/${ avatarInfo.levelExperienceGoal }`, status_energy_value_text: `${ avatarInfo.energy }/${ avatarInfo.maximumEnergy }`,
            status_wellbeing_value_text: avatarInfo.dead ? '00:00:00' : formattedDuration(remainingTimeToLive),
            status_rarity_level: LocalizeText('infostand.pet.text.raritylevel', [ 'level' ], [ LocalizeText(`infostand.pet.raritylevel.${ avatarInfo.rarityLevel }`) ]),
            petrespect_text: LocalizeText('infostand.text.petrespect', [ 'count' ], [ avatarInfo.respect.toString() ]), age_text: LocalizeText('pet.age', [ 'age' ], [ avatarInfo.age.toString() ]),
            owner_text: LocalizeText('infostand.text.petowner', [ 'name' ], [ avatarInfo.ownerName ]), btn_petrespect: LocalizeText('infostand.button.petrespect', [ 'count' ], [ petRespectRemaining.toString() ])
        } }
        visibility={ {
            level_text: !isMonsterPlant, status_skill_text: showSpecialSkill, skill_level_indicator: showSpecialSkill, status_item_list_default: !isMonsterPlant,
            status_item_list_monsterplant: isMonsterPlant, growth_status_text: isMonsterPlant && remainingGrowTime > 0, growth_status_widget: isMonsterPlant && remainingGrowTime > 0,
            petrespect_text: !isMonsterPlant, petrespect_icon: !isMonsterPlant, status_rarity_level: [ 16, 26 ].includes(avatarInfo.petType),
            rarity_item_overlay_widget: isMonsterPlant && avatarInfo.rarityLevel >= 0, button_list: hasButtons,
            ...Object.fromEntries(PET_BUTTONS.map(item => [ item.region, buttonVisibility[item.region] ]))
        } }
        onClose={ onClose } onAction={ (name, event) =>
        {
            if(!event.currentTarget.classList.contains('habbo-layout-node-button')) return;
            if(name === 'btn_move') GetRoomEngine().processRoomObjectOperation(avatarInfo.roomIndex, RoomObjectCategory.UNIT, RoomObjectOperationType.OBJECT_MOVE);
            if(name === 'btn_rotate') GetRoomEngine().processRoomObjectOperation(avatarInfo.roomIndex, RoomObjectCategory.UNIT, RoomObjectOperationType.OBJECT_ROTATE_POSITIVE);
            if(name === 'btn_pick' || name === 'btn_kick') roomSession?.pickupPet(avatarInfo.id);
            if(name === 'btn_train') roomSession?.requestPetCommands(avatarInfo.id);
            if(name === 'btn_buy_food') CreateLinkEvent('catalog/open/' + GetConfiguration('catalog.links')['pets.buy_food']);
            if(name === 'btn_petrespect') respectPet(avatarInfo.id);
            if(name === 'btn_pettreat') SendMessageComposer(new PetRespectComposer(avatarInfo.id));
        } } /></HabboLayoutRuntimeProvider></div>;
}
