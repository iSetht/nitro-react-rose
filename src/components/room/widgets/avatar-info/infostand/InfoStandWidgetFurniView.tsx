import { CrackableDataType, FriendlyTime, GroupInformationComposer, GroupInformationEvent, RoomControllerLevel, RoomObjectCategory, RoomObjectOperationType, RoomObjectVariable, RoomWidgetEnumItemExtradataParameter, RoomWidgetFurniInfoUsagePolicyEnum, SetObjectDataMessageComposer, StringDataType } from '@nitrots/nitro-renderer';
import { FC, ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AvatarInfoFurni, CreateLinkEvent, GetConfiguration, GetGroupInformation, GetRoomEngine, GetUserProfile, LocalizeText, SendMessageComposer } from '../../../../../api';
import { LayoutBadgeImageView, LayoutLimitedEditionCompactPlateView, LayoutRarityLevelView, UserProfileIconView } from '../../../../../common';
import { HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { useMessageEvent, useRoom } from '../../../../../hooks';
import { TruffleTextView, VOLTER_REGULAR_MODIFIED } from '../../../../../truffle';
import { FurniViewView, FurniViewViewSlot } from './FurniViewView';

interface InfoStandWidgetFurniViewProps
{
    avatarInfo: AvatarInfoFurni;
    onClose: () => void;
}

const PICKUP_MODE_NONE = 0;
const PICKUP_MODE_EJECT = 1;
const PICKUP_MODE_FULL = 2;

export const InfoStandWidgetFurniView: FC<InfoStandWidgetFurniViewProps> = ({ avatarInfo = null, onClose = null }) =>
{
    const [ pickupMode, setPickupMode ] = useState(PICKUP_MODE_NONE);
    const [ canMove, setCanMove ] = useState(false);
    const [ canRotate, setCanRotate ] = useState(false);
    const [ canUse, setCanUse ] = useState(false);
    const [ customKeys, setCustomKeys ] = useState<string[]>([]);
    const [ customValues, setCustomValues ] = useState<string[]>([]);
    const [ isCrackable, setIsCrackable ] = useState(false);
    const [ crackableHits, setCrackableHits ] = useState(0);
    const [ crackableTarget, setCrackableTarget ] = useState(0);
    const [ canSeeFurniId, setCanSeeFurniId ] = useState(false);
    const [ groupName, setGroupName ] = useState<string>(null);
    const [ nameHeight, setNameHeight ] = useState(17);
    const [ detailsHeight, setDetailsHeight ] = useState(13);
    const [ panelHeight, setPanelHeight ] = useState(372);
    const [ actionWidth, setActionWidth ] = useState(190);
    const panelRef = useRef<HTMLDivElement>();
    const { roomSession = null } = useRoom();

    useEffect(() =>
    {
        if(!avatarInfo) return;

        let nextPickupMode = PICKUP_MODE_NONE;
        let nextCanMove = false;
        let nextCanRotate = false;
        let nextCanUse = false;
        let nextIsCrackable = false;
        let nextCrackableHits = 0;
        let nextCrackableTarget = 0;
        const nextCustomKeys: string[] = [];
        const nextCustomValues: string[] = [];
        const isController = avatarInfo.roomControllerLevel >= RoomControllerLevel.GUEST;
        const isModerator = avatarInfo.roomControllerLevel >= RoomControllerLevel.MODERATOR;

        if(isController || avatarInfo.isOwner || avatarInfo.isRoomOwner || avatarInfo.isAnyRoomController)
        {
            nextCanMove = true;
            nextCanRotate = !avatarInfo.isWallItem;
        }

        const useEnabled = GetConfiguration<boolean>('infostand.use.button.enabled', false);

        if(useEnabled && (avatarInfo.usagePolicy === RoomWidgetFurniInfoUsagePolicyEnum.EVERYBODY ||
            (avatarInfo.usagePolicy === RoomWidgetFurniInfoUsagePolicyEnum.CONTROLLER && isController) ||
            (avatarInfo.extraParam === RoomWidgetEnumItemExtradataParameter.JUKEBOX && isController) ||
            (avatarInfo.extraParam === RoomWidgetEnumItemExtradataParameter.USABLE_PRODUCT && isController))) nextCanUse = true;

        if(avatarInfo.extraParam === RoomWidgetEnumItemExtradataParameter.CRACKABLE_FURNI)
        {
            const stuffData = avatarInfo.stuffData as CrackableDataType;

            nextCanUse = true;
            nextIsCrackable = true;
            nextCrackableHits = stuffData.hits;
            nextCrackableTarget = stuffData.target;
        }

        if(isModerator)
        {
            const roomObject = GetRoomEngine().getRoomObject(roomSession.roomId, avatarInfo.id, avatarInfo.isWallItem ? RoomObjectCategory.WALL : RoomObjectCategory.FLOOR);
            const customVariables = roomObject?.model.getValue<string[]>(RoomObjectVariable.FURNITURE_CUSTOM_VARIABLES);
            const furnitureData = roomObject?.model.getValue<{ [key: string]: string }>(RoomObjectVariable.FURNITURE_DATA);

            for(const key of customVariables || [])
            {
                nextCustomKeys.push(key);
                nextCustomValues.push(furnitureData?.[key] || '');
            }
        }

        if(avatarInfo.isOwner || avatarInfo.isAnyRoomController) nextPickupMode = PICKUP_MODE_FULL;
        else if(avatarInfo.isRoomOwner || avatarInfo.roomControllerLevel >= RoomControllerLevel.GUILD_ADMIN) nextPickupMode = PICKUP_MODE_EJECT;
        if(avatarInfo.isStickie) nextPickupMode = PICKUP_MODE_NONE;

        setPickupMode(nextPickupMode);
        setCanMove(nextCanMove);
        setCanRotate(nextCanRotate);
        setCanUse(nextCanUse);
        setCustomKeys(nextCustomKeys);
        setCustomValues(nextCustomValues);
        setIsCrackable(nextIsCrackable);
        setCrackableHits(nextCrackableHits);
        setCrackableTarget(nextCrackableTarget);
        setCanSeeFurniId(avatarInfo.isAnyRoomController);
        setGroupName(null);

        if(avatarInfo.groupId > 0) SendMessageComposer(new GroupInformationComposer(avatarInfo.groupId, false));
    }, [ avatarInfo, roomSession ]);

    useMessageEvent<GroupInformationEvent>(GroupInformationEvent, event =>
    {
        const parser = event.getParser();

        if(!avatarInfo || avatarInfo.groupId !== parser.id || parser.flag) return;

        setGroupName(parser.title);
    });

    useLayoutEffect(() =>
    {
        const nameCanvas = panelRef.current?.querySelector<HTMLCanvasElement>('[data-habbo-node-name="name_text"] canvas');
        const detailsCanvas = panelRef.current?.querySelector<HTMLCanvasElement>('[data-habbo-node-name="furni_details_text"] canvas');
        const nextNameHeight = Math.max(12, (nameCanvas?.height || 12) + 5);
        const nextDetailsHeight = Math.max(13, (detailsCanvas?.height || 8) + 5);

        setNameHeight(current => current === nextNameHeight ? current : nextNameHeight);
        setDetailsHeight(current => current === nextDetailsHeight ? current : nextDetailsHeight);
    }, [ avatarInfo?.name, canSeeFurniId, crackableHits, crackableTarget, isCrackable ]);

    useLayoutEffect(() =>
    {
        const list = panelRef.current?.querySelector<HTMLElement>('[data-habbo-node-name="infostand_element_list"]');
        const childrenContainer = list?.querySelector<HTMLElement>(':scope > .habbo-layout-node-children');

        if(!list || !childrenContainer) return;

        const children = Array.from(childrenContainer.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
        const resize = () =>
        {
            const listTop = list.getBoundingClientRect().top;
            const contentBottom = children.reduce((bottom, child) =>
            {
                const rectangle = child.getBoundingClientRect();

                return rectangle.height > 0 ? Math.max(bottom, rectangle.bottom - listTop) : bottom;
            }, 0);
            const nextPanelHeight = Math.max(21, Math.ceil(contentBottom) + 20);

            setPanelHeight(current => current === nextPanelHeight ? current : nextPanelHeight);
        };
        const observer = new ResizeObserver(resize);

        children.forEach(child => observer.observe(child));
        resize();

        return () => observer.disconnect();
    }, [ avatarInfo, canSeeFurniId, customKeys.length, detailsHeight, groupName, isCrackable, nameHeight ]);

    useLayoutEffect(() =>
    {
        const list = panelRef.current?.querySelector<HTMLElement>('[data-habbo-node-name="button_list"]');
        const children = list?.querySelector<HTMLElement>(':scope > .habbo-layout-node-children');

        if(!list || !children) return;

        const resize = () =>
        {
            const visible = Array.from(children.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.getBoundingClientRect().width > 0);
            const left = list.getBoundingClientRect().left;
            const width = visible.reduce((maximum, child) => Math.max(maximum, child.getBoundingClientRect().right - left), 0);

            setActionWidth(current => current === Math.ceil(width) ? current : Math.ceil(width));
        };
        const observer = new ResizeObserver(resize);

        Array.from(children.children).forEach(child => observer.observe(child));
        resize();

        return () => observer.disconnect();
    }, [ canMove, canRotate, canUse, pickupMode ]);

    const updateCustomValue = useCallback((index: number, value: string) =>
    {
        setCustomValues(current => current.map((entry, entryIndex) => entryIndex === index ? value : entry));
    }, []);

    const saveCustomVariables = useCallback(() =>
    {
        const values = new Map<string, string>();

        customKeys.forEach((key, index) => values.set(key, customValues[index] || ''));
        SendMessageComposer(new SetObjectDataMessageComposer(avatarInfo.id, values));
    }, [ avatarInfo, customKeys, customValues ]);

    const getGroupBadgeCode = useCallback(() =>
    {
        const data = avatarInfo.stuffData as StringDataType;

        return data instanceof StringDataType ? data.getValue(2) : null;
    }, [ avatarInfo ]);

    if(!avatarInfo) return null;

    const imageHeight = Math.min(avatarInfo.image?.height || 40, 200);
    const imageContainerHeight = Math.max(45, imageHeight + 10);
    const showOwner = avatarInfo.ownerId !== 0;
    const showGroup = avatarInfo.groupId > 0;
    const showExpiration = avatarInfo.expiration >= 0 && avatarInfo.isOwner;
    const rentedByOwner = avatarInfo.isOwner && avatarInfo.expiration >= 0;
    const showCatalog = !rentedByOwner && avatarInfo.purchaseOfferId >= 0;
    const showRent = !rentedByOwner && avatarInfo.rentOfferId >= 0;
    const showExtend = rentedByOwner && avatarInfo.rentCouldBeUsedForBuyout;
    const showBuyout = rentedByOwner && avatarInfo.purchaseCouldBeUsedForBuyout;
    const showPurchaseButtons = showCatalog || showRent || showExtend || showBuyout;
    const hasActions = canMove || canRotate || pickupMode !== PICKUP_MODE_NONE || canUse;
    const showCustomVariables = customKeys.length > 0;
    const customHeight = showCustomVariables ? 36 + (customKeys.length * 26) : 0;
    const furniDetails = isCrackable
        ? LocalizeText('infostand.crackable_furni.hits_remaining', [ 'hits', 'target' ], [ crackableHits.toString(), crackableTarget.toString() ])
        : (canSeeFurniId ? `id: ${ avatarInfo.id }` : '');
    const showFurniDetails = furniDetails.length > 0;
    const rootWidth = Math.max(190, hasActions ? actionWidth : 0);
    const rootHeight = panelHeight + (showCustomVariables ? customHeight + 10 : 0) + (hasActions ? 35 : 0);
    const isBuilderClubFurni = avatarInfo.id >= 2147418112;
    const isTemporaryFurni = avatarInfo.id >= 2147401728 && avatarInfo.id <= 2147418111;
    const panelColor = isBuilderClubFurni ? 0x331C00 : (isTemporaryFurni ? 0x142B44 : 0x3D3D3D);
    const spacerColor = isBuilderClubFurni ? 0xFF543D18 : (isTemporaryFurni ? 0xFF2F4C6B : 0xFF333333);
    const slots: Partial<Record<FurniViewViewSlot, ReactNode>> = {
        image: avatarInfo.image?.src ? <img className="furni-xml-image" src={ avatarInfo.image.src } alt="" /> : null,
        owner_link: showOwner ? <UserProfileIconView userId={ avatarInfo.ownerId } /> : null,
        group_badge_image: showGroup ? <LayoutBadgeImageView badgeCode={ getGroupBadgeCode() } isGroup /> : null,
        unique_item_plaque_widget: avatarInfo.stuffData.isUnique
            ? <LayoutLimitedEditionCompactPlateView uniqueNumber={ avatarInfo.stuffData.uniqueNumber } uniqueSeries={ avatarInfo.stuffData.uniqueSeries } />
            : null,
        rarity_item_overlay_widget: avatarInfo.stuffData.rarityLevel >= 0 ? <LayoutRarityLevelView level={ avatarInfo.stuffData.rarityLevel } /> : null,
        variable_list: showCustomVariables ? <div className="furni-xml-variable-list">{ customKeys.map((key, index) =>
            <label key={ key } className="furni-xml-variable-row">
                <TruffleTextView format={ VOLTER_REGULAR_MODIFIED } color={ 0xFFFFFF } text={ key } />
                <input value={ customValues[index] || '' } onChange={ event => updateCustomValue(index, event.currentTarget.value) } />
            </label>) }</div> : null
    };
    const geometryOverrides = {
        info_border: { x: rootWidth - 190, height: panelHeight },
        infostand_element_list: { height: Math.max(1, panelHeight - 20) },
        name_text: { height: nameHeight },
        image: { height: imageHeight },
        image_container: { height: imageContainerHeight },
        unique_item_background_container: { height: imageContainerHeight },
        unique_item_overlay_container: { height: imageContainerHeight },
        rarity_item_overlay_container: { height: imageContainerHeight },
        custom_variables: { x: rootWidth - 190, height: customHeight },
        variable_list: { height: customKeys.length * 26 },
        furni_details_text: { height: detailsHeight },
        button_list: { x: rootWidth - actionWidth, width: actionWidth }
    };

    return <div ref={ panelRef } className="infostand-xml-controller-root">
        <HabboLayoutRuntimeProvider controller={ {
            rootSize: { width: rootWidth, height: rootHeight },
            geometryOverrides,
            colors: { info_border: panelColor },
            backgroundColors: {
                images_spacer: spacerColor,
                owner_spacer: spacerColor,
                group_details_spacer: spacerColor,
                furni_details_spacer: spacerColor
            }
        } }>
            <FurniViewView
                className="nitro-infostand-furni-layout"
                slots={ slots }
                captions={ {
                    name_text: avatarInfo.name,
                    owner_name: avatarInfo.ownerName || '',
                    group_name: groupName || '',
                    expiration_text: showExpiration ? LocalizeText('infostand.rent.expiration', [ 'time' ], [ FriendlyTime.format(avatarInfo.expiration) ]) : '',
                    pickup: LocalizeText(pickupMode === PICKUP_MODE_EJECT ? 'infostand.button.eject' : 'infostand.button.pickup'),
                    furni_details_text: furniDetails
                } }
                visibility={ {
                    nft_indicator: false,
                    owner_spacer: showOwner,
                    owner_region: showOwner,
                    owner_link: showOwner,
                    bcw_icon: false,
                    temp_icon: false,
                    group_details_spacer: showGroup,
                    group_details_container: showGroup,
                    group_badge_image: showGroup,
                    group_name: showGroup,
                    expiration_text: showExpiration,
                    purchase_buttons: showPurchaseButtons,
                    bc_place_button: false,
                    catalog_button: showCatalog,
                    rent_button: showRent,
                    extend_button: showExtend,
                    buyout_button: showBuyout,
                    furni_details_spacer: showFurniDetails,
                    furni_details_text: showFurniDetails,
                    unique_item_background_container: avatarInfo.stuffData.isUnique,
                    unique_item_overlay_container: avatarInfo.stuffData.isUnique,
                    rarity_item_overlay_container: avatarInfo.stuffData.rarityLevel >= 0,
                    custom_variables: showCustomVariables,
                    button_list: hasActions,
                    move: canMove,
                    rotate: canRotate,
                    pickup: pickupMode !== PICKUP_MODE_NONE,
                    save_branding_configuration: false,
                    use: canUse,
                    wired_inspect: false,
                    wired_chest_elements: false,
                    name_extra_text: false,
                    chest_item_count: false
                } }
                onClose={ onClose }
                onAction={ (name, event) =>
                {
                    if(name === 'owner_region' && showOwner) GetUserProfile(avatarInfo.ownerId);
                    if(name === 'group_details_container' && showGroup) GetGroupInformation(avatarInfo.groupId);
                    if(name === 'catalog_button') CreateLinkEvent(`catalog/open/offerId/${ avatarInfo.purchaseOfferId }`);
                    if(name === 'rent_button') CreateLinkEvent(`catalog/open/offerId/${ avatarInfo.rentOfferId }`);
                    if(name === 'set_values') saveCustomVariables();
                    if(!event.currentTarget.classList.contains('habbo-layout-node-button')) return;
                    if(name === 'move') GetRoomEngine().processRoomObjectOperation(avatarInfo.id, avatarInfo.category, RoomObjectOperationType.OBJECT_MOVE);
                    if(name === 'rotate') GetRoomEngine().processRoomObjectOperation(avatarInfo.id, avatarInfo.category, RoomObjectOperationType.OBJECT_ROTATE_POSITIVE);
                    if(name === 'pickup') GetRoomEngine().processRoomObjectOperation(avatarInfo.id, avatarInfo.category, pickupMode === PICKUP_MODE_FULL ? RoomObjectOperationType.OBJECT_PICKUP : RoomObjectOperationType.OBJECT_EJECT);
                    if(name === 'use') GetRoomEngine().useRoomObject(avatarInfo.id, avatarInfo.category);
                } } />
        </HabboLayoutRuntimeProvider>
    </div>;
}
