import { BadgePointLimitsEvent, ILinkEventTracker, IRoomSession, RoomEngineObjectEvent, RoomEngineObjectPlacedEvent, RoomObjectVariable, RoomPreviewer, RoomSessionEvent, Vector3d } from '@nitrots/nitro-renderer';
import { FC, ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AddEventLinkTracker, attemptBotPlacement, attemptItemPlacement, attemptPetPlacement, CreateLinkEvent, DispatchUiEvent, FurniCategory, GetLocalization, GetRoomEngine, GetSessionDataManager, isObjectMoverRequested, LocalizeBadgeDescription, LocalizeBadgeName, LocalizeText, RemoveLinkEventTracker, setObjectMoverRequested, UnseenItemCategory } from '../../../api';
import { DraggableWindow, LayoutAvatarImageView, LayoutBadgeImageView, LayoutLimitedEditionCompactPlateView, LayoutPetImageView, LayoutRarityLevelView, LayoutRoomPreviewerView, NitroCardContentView, NitroCardHeaderView, NitroCardView } from '../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../common/habbo';
import { CatalogPostMarketplaceOfferEvent } from '../../../events';
import { useInventoryBadges, useInventoryBots, useInventoryFurni, useInventoryPets, useInventoryTrade, useInventoryUnseenTracker, useMessageEvent, useRoomEngineEvent, useRoomSessionManagerEvent } from '../../../hooks';
import { TruffleTextView } from '../../../truffle';
import { InventoryView as InventoryLayoutView, InventoryViewSlot } from '../InventoryView';
import { InventoryTradeView } from './furniture/InventoryTradeView';
import { getFurnitureDescription, getFurnitureTypeFilterIds } from './controls/furniture/InventoryFurnitureUtilities';
import { InventoryActiveBadgeGridSlot, InventoryBadgeGridSlot, InventoryFurnitureGridSlot, InventoryPetOrBotGridSlot, InventorySearchSlot, InventorySelectSlot } from './InventorySlots';
import './InventoryContainer.scss';

interface InventoryWindowProps
{
    visible: boolean;
    currentTab: string;
    roomSession: IRoomSession;
    roomPreviewer: RoomPreviewer;
    onTabChange: (tab: string) => void;
    onClose: () => void;
}

const GENERATED_TO_NITRO_TAB: Record<string, string> = {
    furni: 'inventory.furni',
    pets: 'inventory.furni.tab.pets',
    badges: 'inventory.badges',
    bots: 'inventory.bots'
};

const NITRO_TO_GENERATED_TAB: Record<string, string> = {
    'inventory.furni': 'furni',
    'inventory.furni.tab.pets': 'pets',
    'inventory.badges': 'badges',
    'inventory.bots': 'bots'
};

const INVENTORY_BUTTON_TEXT_COLORS = {
    open_catalog_btn: 0x000000,
    placeinroom_btn: 0x000000,
    goto_room_btn: 0x000000,
    offertotrade_btn: 0x000000,
    sell_btn: 0x000000,
    use_btn: 0x000000,
    extendrent_btn: 0x000000,
    buyrenteditem_btn: 0x000000,
    nextItemButton: 0x000000,
    viewItemButton: 0x000000,
    place_button: 0x000000,
    wearBadge_button: 0x000000
};

const InventoryWindow: FC<InventoryWindowProps> = ({ visible, currentTab, roomSession, roomPreviewer, onTabChange, onClose }) =>
{
    const [ furnitureSearchValue, setFurnitureSearchValue ] = useState('');
    const [ mainFilter, setMainFilter ] = useState('all');
    const [ typeFilter, setTypeFilter ] = useState('any');
    const [ petSearchValue, setPetSearchValue ] = useState('');
    const [ petTypeFilter, setPetTypeFilter ] = useState('-1');
    const [ badgeSearchValue, setBadgeSearchValue ] = useState('');
    const [ badgeFilter, setBadgeFilter ] = useState('all');
    const containerRef = useRef<HTMLElement>();
    const [ skinReadyTabs, setSkinReadyTabs ] = useState<Set<string>>(() => new Set());
    const activatedTabsRef = useRef(new Map<string, { id: number; deactivate: (id: number) => void }>());
    const { isLoading: furniLoading = true, groupItems = [], selectedItem = null, activate: activateFurni = null, deactivate: deactivateFurni = null } = useInventoryFurni();
    const { isLoading: petsLoading = true, petItems = [], selectedPet = null, activate: activatePets = null, deactivate: deactivatePets = null } = useInventoryPets();
    const { isLoading: badgesLoading = true, badgeCodes = [], selectedBadgeCode = null, isWearingBadge = null, canWearBadges = null, toggleBadge = null, getBadgeId = null, activate: activateBadges = null, deactivate: deactivateBadges = null } = useInventoryBadges();
    const { isLoading: botsLoading = true, botItems = [], selectedBot = null, activate: activateBots = null, deactivate: deactivateBots = null } = useInventoryBots();
    const { isUnseen = null, removeUnseen = null, resetItems = null } = useInventoryUnseenTracker();
    const generatedTab = NITRO_TO_GENERATED_TAB[currentTab] || 'furni';
    const selectedDescription = getFurnitureDescription(selectedItem);
    const activeCount = generatedTab === 'pets' ? petItems.length : generatedTab === 'badges' ? badgeCodes.length : generatedTab === 'bots' ? botItems.length : groupItems.length;
    const isLoading = generatedTab === 'pets' ? petsLoading : generatedTab === 'badges' ? badgesLoading : generatedTab === 'bots' ? botsLoading : furniLoading;
    const selectedFurnitureItem = selectedItem?.getLastItem();
    const tradeableCount = selectedItem?.items.filter(item => !item.locked && item.isTradable).length || 0;
    const recyclableCount = selectedItem?.items.filter(item => !item.locked && item.recyclable).length || 0;
    const canPlacePet = !!selectedPet && !!roomSession && (roomSession.isRoomOwner || roomSession.allowPets);
    const canPlaceBot = !!selectedBot && !!roomSession?.isRoomOwner;
    const canPlacePetOrBot = generatedTab === 'pets' ? canPlacePet : generatedTab === 'bots' ? canPlaceBot : false;
    const canToggleBadge = !!selectedBadgeCode && (isWearingBadge?.(selectedBadgeCode) || canWearBadges?.());
    const isEmpty = !isLoading && generatedTab !== 'badges' && activeCount === 0;
    const isSkinPending = visible && !isLoading && !isEmpty && !skinReadyTabs.has(generatedTab);
    const emptyTitleKey = generatedTab === 'pets' ? 'inventory.empty.pets.title' : generatedTab === 'bots' ? 'inventory.empty.bots.title' : 'inventory.empty.title';
    const emptyDescriptionKey = generatedTab === 'pets' ? 'inventory.empty.pets.desc' : generatedTab === 'bots' ? 'inventory.empty.bots.desc' : 'inventory.empty.desc';
    const petTypeIds = Array.from(new Set(petItems.map(item => item.petData.typeId)));

    useEffect(() =>
    {
        if(!visible) return;
        if(activatedTabsRef.current.has(generatedTab)) return;

        const activate = generatedTab === 'pets' ? activatePets : generatedTab === 'badges' ? activateBadges : generatedTab === 'bots' ? activateBots : activateFurni;
        const deactivate = generatedTab === 'pets' ? deactivatePets : generatedTab === 'badges' ? deactivateBadges : generatedTab === 'bots' ? deactivateBots : deactivateFurni;
        const id = activate();

        activatedTabsRef.current.set(generatedTab, { id, deactivate });
    }, [ activateBadges, activateBots, activateFurni, activatePets, deactivateBadges, deactivateBots, deactivateFurni, deactivatePets, generatedTab, visible ]);

    useEffect(() => () =>
    {
        activatedTabsRef.current.forEach(({ id, deactivate }) => deactivate(id));
        activatedTabsRef.current.clear();
    }, []);

    useLayoutEffect(() =>
    {
        const root = containerRef.current;

        if(!root) return;

        if(!visible && root.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();

        root.inert = !visible;
    }, [ visible ]);

    useEffect(() =>
    {
        if(!isSkinPending) return;

        const root = containerRef.current;

        if(!root) return;

        let disposed = false;
        let animationFrame = 0;
        let stableSignature = '';
        const inspect = () =>
        {
            if(disposed) return;

            const contentArea = root.querySelector<HTMLElement>('[data-habbo-node-name="contentArea"]');

            if(!contentArea) return;

            const canvases = Array.from(contentArea.querySelectorAll<HTMLCanvasElement>('canvas.habbo-skin-view')).filter(canvas =>
            {
                let element: HTMLElement = canvas;

                while(element && element !== contentArea)
                {
                    const style = window.getComputedStyle(element);

                    if(style.display === 'none' || style.visibility === 'hidden') return false;

                    element = element.parentElement;
                }

                return canvas.clientWidth > 0 && canvas.clientHeight > 0;
            });

            if(!canvases.length || canvases.some(canvas => canvas.dataset.skinReady !== 'true'))
            {
                stableSignature = '';
                return;
            }

            const signature = canvases.map(canvas => `${ canvas.dataset.registryId }:${ canvas.dataset.layout }:${ canvas.width }x${ canvas.height }`).join('|');

            if(signature !== stableSignature)
            {
                stableSignature = signature;
                animationFrame = window.requestAnimationFrame(inspect);
                return;
            }

            setSkinReadyTabs(current =>
            {
                if(current.has(generatedTab)) return current;

                const next = new Set(current);

                next.add(generatedTab);

                return next;
            });
        };
        const observer = new MutationObserver(inspect);

        observer.observe(root, { attributes: true, attributeFilter: [ 'data-skin-ready' ], childList: true, subtree: true });
        root.addEventListener('habbo-skin-ready', inspect);
        animationFrame = window.requestAnimationFrame(inspect);

        return () =>
        {
            disposed = true;
            observer.disconnect();
            root.removeEventListener('habbo-skin-ready', inspect);
            window.cancelAnimationFrame(animationFrame);
        };
    }, [ generatedTab, isSkinPending ]);

    useEffect(() =>
    {
        if(!selectedItem || !roomPreviewer || !selectedFurnitureItem) return;

        const roomEngine = GetRoomEngine();
        let wallType = roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_WALL_TYPE) || '101';
        let floorType = roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_FLOOR_TYPE) || '101';
        let landscapeType = roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_LANDSCAPE_TYPE) || '1.1';

        roomPreviewer.reset(false);
        roomPreviewer.updateObjectRoom(floorType, wallType, landscapeType);
        roomPreviewer.updateRoomWallsAndFloorVisibility(true, true);

        if([ FurniCategory.WALL_PAPER, FurniCategory.FLOOR, FurniCategory.LANDSCAPE ].includes(selectedFurnitureItem.category))
        {
            if(selectedFurnitureItem.category === FurniCategory.FLOOR) floorType = selectedItem.stuffData.getLegacyString();
            if(selectedFurnitureItem.category === FurniCategory.WALL_PAPER) wallType = selectedItem.stuffData.getLegacyString();
            if(selectedFurnitureItem.category === FurniCategory.LANDSCAPE) landscapeType = selectedItem.stuffData.getLegacyString();
            roomPreviewer.updateObjectRoom(floorType, wallType, landscapeType);

            if(selectedFurnitureItem.category === FurniCategory.LANDSCAPE)
            {
                const data = GetSessionDataManager().getWallItemDataByName('window_double_default');

                if(data) roomPreviewer.addWallItemIntoRoom(data.id, new Vector3d(90, 0, 0), data.customParams);
            }
        }
        else if(selectedItem.isWallItem) roomPreviewer.addWallItemIntoRoom(selectedItem.type, new Vector3d(90), selectedFurnitureItem.stuffData.getLegacyString());
        else roomPreviewer.addFurnitureIntoRoom(selectedItem.type, new Vector3d(90), selectedItem.stuffData, selectedFurnitureItem.extra.toString());
    }, [ roomPreviewer, selectedFurnitureItem, selectedItem ]);

    useEffect(() =>
    {
        if(!selectedItem?.hasUnseenItems) return;

        resetItems(UnseenItemCategory.FURNI, selectedItem.items.map(item => item.id));
        selectedItem.hasUnseenItems = false;
    }, [ resetItems, selectedItem ]);

    useEffect(() =>
    {
        if(!selectedPet || !isUnseen(UnseenItemCategory.PET, selectedPet.petData.id)) return;

        removeUnseen(UnseenItemCategory.PET, selectedPet.petData.id);
    }, [ isUnseen, removeUnseen, selectedPet ]);

    useEffect(() =>
    {
        if(!selectedBadgeCode || !isUnseen(UnseenItemCategory.BADGE, getBadgeId(selectedBadgeCode))) return;

        removeUnseen(UnseenItemCategory.BADGE, getBadgeId(selectedBadgeCode));
    }, [ getBadgeId, isUnseen, removeUnseen, selectedBadgeCode ]);

    useEffect(() =>
    {
        if(!selectedBot || !isUnseen(UnseenItemCategory.BOT, selectedBot.botData.id)) return;

        removeUnseen(UnseenItemCategory.BOT, selectedBot.botData.id);
    }, [ isUnseen, removeUnseen, selectedBot ]);

    const slots: Partial<Record<InventoryViewSlot, ReactNode>> = {
        FURNI_ITEM_GRID: <InventoryFurnitureGridSlot searchValue={ furnitureSearchValue } mainFilter={ mainFilter } typeFilter={ typeFilter } />,
        grid: <InventoryPetOrBotGridSlot currentTab={ currentTab } searchValue={ petSearchValue } typeFilter={ petTypeFilter } />,
        BADGE_ITEM_GRID: <InventoryBadgeGridSlot searchValue={ badgeSearchValue } badgeFilter={ badgeFilter } />,
        ACTIVE_BADGE_ITEM_GRID: <InventoryActiveBadgeGridSlot />,
        filter: generatedTab === 'pets'
            ? <InventorySearchSlot value={ petSearchValue } onChange={ setPetSearchValue } />
            : generatedTab === 'badges'
                ? <InventorySearchSlot value={ badgeSearchValue } onChange={ setBadgeSearchValue } />
                : <InventorySearchSlot value={ furnitureSearchValue } onChange={ setFurnitureSearchValue } />,
        'filter.options': generatedTab === 'pets'
            ? <InventorySelectSlot value={ petTypeFilter } onChange={ setPetTypeFilter } options={ [ { value: '-1', label: LocalizeText('inventory.pets.filter.type.all') }, ...petTypeIds.map(typeId => ({ value: typeId.toString(), label: LocalizeText(`pet.type.${ typeId }`) })) ] } />
            : generatedTab === 'badges'
                ? <InventorySelectSlot value={ badgeFilter } onChange={ setBadgeFilter } options={ [ 'all', 'normal_badges', 'achievements' ].map(value => ({ value, label: LocalizeText(`inventory.badges.filter.${ value }`) })) } />
                : <InventorySelectSlot value={ mainFilter } onChange={ value =>
                {
                    setMainFilter(value);
                    setTypeFilter('any');
                } } options={ [ 'all', 'floor_items', 'wall_items', 'room_layout' ].map(value => ({ value, label: LocalizeText(`inventory.furni.filter.main.${ value }`) })) } />,
        'placement.options': <InventorySelectSlot value={ typeFilter } onChange={ setTypeFilter } options={ getFurnitureTypeFilterIds(mainFilter).map(value => ({ value, label: LocalizeText(`inventory.furni.filter.type.${ value }`) })) } />,
        'filter.rarity': generatedTab === 'pets'
            ? <InventorySelectSlot value="-1" options={ [ { value: '-1', label: LocalizeText('inventory.pets.filter.rarity.all') } ] } />
            : <InventorySelectSlot value="all" options={ [ { value: 'all', label: LocalizeText('inventory.badges.filter.rarity.all') } ] } />,
        furni_preview_region: <div className="inventory-preview-spacer" />,
        furni_preview_widget: visible && generatedTab === 'furni' && roomPreviewer && selectedItem ? <div className="inventory-room-preview"><LayoutRoomPreviewerView roomPreviewer={ roomPreviewer } height={ 130 } fitHeight bare /></div> : null,
        preview_image: generatedTab === 'pets' && selectedPet
            ? <div className="inventory-pet-preview"><LayoutPetImageView figure={ selectedPet.petData.figureData.figuredata } direction={ 4 } /></div>
            : generatedTab === 'bots' && selectedBot
                ? <div className="inventory-bot-preview"><LayoutAvatarImageView figure={ selectedBot.botData.figure } direction={ 4 } /></div>
                : null,
        badge_image: selectedBadgeCode ? <div className="inventory-badge-preview"><LayoutBadgeImageView badgeCode={ selectedBadgeCode } /></div> : null,
        badgeName: selectedBadgeCode ? <div className="inventory-badge-name"><TruffleTextView text={ LocalizeBadgeName(selectedBadgeCode) } format="id_heading_2" color={ 0x000000 } /></div> : null,
        badgeDescription: selectedBadgeCode ? <div className="inventory-badge-description"><TruffleTextView text={ LocalizeBadgeDescription(selectedBadgeCode) } format="il_regular" color={ 0x000000 } width={ 271 } wordWrap /></div> : null,
        tradeable_icon: selectedItem ? <HabboBitmapView className="habbo-layout-static-bitmap" assetName={ tradeableCount ? 'inventory_furni_trade_icon' : 'inventory_furni_no_trade_icon' } stretchedX={ false } stretchedY={ false } pivotPoint="center" /> : null,
        recyclable_icon: selectedItem ? <HabboBitmapView className="habbo-layout-static-bitmap" assetName={ recyclableCount ? 'inventory_furni_recycle_icon' : 'inventory_furni_no_recycle_icon' } stretchedX={ false } stretchedY={ false } pivotPoint="center" /> : null,
        unique_limited_item_overlay_widget: selectedItem?.stuffData.isUnique ? <LayoutLimitedEditionCompactPlateView uniqueNumber={ selectedItem.stuffData.uniqueNumber } uniqueSeries={ selectedItem.stuffData.uniqueSeries } /> : null,
        rarity_item_overlay_widget: selectedItem?.stuffData.rarityLevel >= 0 ? <LayoutRarityLevelView level={ selectedItem.stuffData.rarityLevel } /> : null
    };
    // Sulake source: inventory/furni/FurniView.as updateActionView(),
    // inventory/pets/PetsView.as updatePreview(), inventory/bots/BotsView.as
    // updatePreview(), and inventory/badges/BadgesView.as setBadgeName().
    // Runtime data always replaces (or clears) the XML's design-time captions.
    const captions: Partial<Record<InventoryViewSlot, string>> = {
        furni_name: selectedItem?.name || '',
        furni_description: selectedDescription,
        furni_extra: '',
        preview_text: selectedPet?.petData.name || '',
        preview_description: selectedPet ? LocalizeText(`pet.type.${ selectedPet.petData.typeId }`) : '',
        preview_info: '',
        bot_name: selectedBot?.botData.name || '',
        bot_description: selectedBot?.botData.motto || '',
        badgeName: selectedBadgeCode ? LocalizeBadgeName(selectedBadgeCode) : '',
        badgeDescription: selectedBadgeCode ? LocalizeBadgeDescription(selectedBadgeCode) : '',
        wearBadge_button: selectedBadgeCode ? LocalizeText(isWearingBadge(selectedBadgeCode) ? 'inventory.badges.clearbadge' : 'inventory.badges.wearbadge') : '',
        inventory_empty_title: LocalizeText(emptyTitleKey),
        inventory_empty_description: LocalizeText(emptyDescriptionKey),
        'items.shown': ''
    };
    captions.preview_info = generatedTab === 'pets'
        ? (roomSession?.isRoomOwner ? '' : LocalizeText(roomSession?.allowPets ? 'inventory.pets.allowed' : 'inventory.pets.forbidden'))
        : generatedTab === 'bots'
            ? (roomSession?.isRoomOwner ? '' : LocalizeText('inventory.bots.forbidden'))
            : '';
    captions.tradeable_number = tradeableCount ? tradeableCount.toString() : '';
    captions.recyclable_number = recyclableCount ? recyclableCount.toString() : '';
    const visibility: Partial<Record<InventoryViewSlot, boolean>> = {
        collectibles: false,
        rentables: false,
        empty_container: isEmpty,
        contentArea: !isLoading && !isEmpty,
        loading_container: isLoading || isSkinPending,
        clear_filter_button: false,
        item_grid_pages: false,
        nextItemButton: false,
        viewItemButton: false,
        'items.shown': false,
        furni_extra: false,
        furni_preview_region: generatedTab === 'furni' && !!selectedItem,
        furni_preview_widget: generatedTab === 'furni' && !!selectedItem,
        furni_name: generatedTab === 'furni' && !!selectedItem,
        furni_description: generatedTab === 'furni' && !!selectedItem,
        spacer: generatedTab === 'furni' && !!selectedItem,
        placeinroom_btn: generatedTab === 'furni' && !!selectedItem && !!roomSession,
        goto_room_btn: false,
        offertotrade_btn: false,
        offertotrade_cnt: false,
        sell_btn: generatedTab === 'furni' && !!selectedItem?.isSellable,
        use_btn: false,
        extendrent_btn: false,
        buyrenteditem_btn: false,
        place_button: generatedTab === 'pets' || generatedTab === 'bots',
        tradeable_info_region: generatedTab === 'furni' && !!selectedItem,
        tradeable_icon: generatedTab === 'furni' && !!selectedItem,
        tradeable_number: generatedTab === 'furni' && tradeableCount > 0,
        recyclable_info_region: generatedTab === 'furni' && !!selectedItem,
        recyclable_icon: generatedTab === 'furni' && !!selectedItem,
        recyclable_number: generatedTab === 'furni' && recyclableCount > 0,
        unique_limited_item_overlay_widget: generatedTab === 'furni' && !!selectedItem?.stuffData.isUnique,
        rarity_item_overlay_widget: generatedTab === 'furni' && selectedItem?.stuffData.rarityLevel >= 0,
        badge_image: !!selectedBadgeCode,
        badgeName: !!selectedBadgeCode,
        badgeDescription: !!selectedBadgeCode,
        badgeOwnerCount: false,
        badgeRarity: false,
        badgeRarityBorder: false,
        badgeRarityTag: false,
        achievements_score_container: false,
        wearBadge_button: true
    };
    // Sulake source: inventory/furni/FurniView.as init(),
    // updateButtonAvailability(), and removeButtons(). furni_preview_region is
    // reparented into preview_element_list ahead of the caption/button items.
    const itemListOrder: Partial<Record<InventoryViewSlot, InventoryViewSlot[]>> = {
        preview_element_list: [
            'furni_preview_region', 'furni_name', 'furni_description', 'furni_extra', 'spacer',
            'placeinroom_btn', 'goto_room_btn', 'offertotrade_cnt', 'offertotrade_btn',
            'sell_btn', 'use_btn', 'extendrent_btn', 'buyrenteditem_btn'
        ]
    };
    return <DraggableWindow uniqueKey="inventory" handleSelector=".inventory-layout .habbo-layout-frame-caption">
        <aside ref={ containerRef } className={ `inventory-container ${ isSkinPending ? 'is-skin-pending' : '' }` } style={ { visibility: visible ? 'visible' : 'hidden' } }>
            <HabboLayoutRuntimeProvider controller={ { textColors: INVENTORY_BUTTON_TEXT_COLORS, enabled: { place_button: canPlacePetOrBot, wearBadge_button: canToggleBadge }} }>
                <InventoryLayoutView
                    className="inventory-layout nitro-inventory"
                    slots={ slots }
                    visibility={ visibility }
                    captions={ captions }
                    itemListOrder={ itemListOrder }
                    initialActiveTabs={ { '0.0.0': generatedTab } }
                    onClose={ onClose }
                    onAction={ name =>
                    {
                        if((name === 'placeinroom_btn' || name === 'furni_preview_region') && selectedItem) attemptItemPlacement(selectedItem);
                        if(name === 'sell_btn' && selectedFurnitureItem?.sellable) DispatchUiEvent(new CatalogPostMarketplaceOfferEvent(selectedFurnitureItem));
                        if(name === 'place_button' && generatedTab === 'pets' && canPlacePet) attemptPetPlacement(selectedPet);
                        if(name === 'place_button' && generatedTab === 'bots' && canPlaceBot) attemptBotPlacement(selectedBot);
                        if(name === 'wearBadge_button' && canToggleBadge) toggleBadge?.(selectedBadgeCode);
                        if(name === 'open_catalog_btn') CreateLinkEvent('catalog/open');
                    } }
                    onTabChange={ (_context, tab) => onTabChange(GENERATED_TO_NITRO_TAB[tab] || 'inventory.furni') } />
            </HabboLayoutRuntimeProvider>
        </aside>
    </DraggableWindow>;
};

const TAB_FURNITURE = 'inventory.furni';

export const InventoryContainer: FC = () =>
{
    const [ isVisible, setIsVisible ] = useState(false);
    const [ currentTab, setCurrentTab ] = useState(TAB_FURNITURE);
    const [ roomSession, setRoomSession ] = useState<IRoomSession>(null);
    const [ roomPreviewer, setRoomPreviewer ] = useState<RoomPreviewer>(null);
    const hasOpenedRef = useRef(false);
    const { isTrading = false, stopTrading = null } = useInventoryTrade();

    if(isVisible && !isTrading) hasOpenedRef.current = true;

    const onClose = () =>
    {
        if(isTrading) stopTrading();

        setIsVisible(false);
    };

    useRoomEngineEvent<RoomEngineObjectPlacedEvent>(RoomEngineObjectEvent.PLACED, event =>
    {
        if(!isObjectMoverRequested()) return;

        setObjectMoverRequested(false);

        if(!event.placedInRoom) setIsVisible(true);
    });

    useRoomSessionManagerEvent<RoomSessionEvent>([ RoomSessionEvent.CREATED, RoomSessionEvent.ENDED ], event =>
    {
        if(event.type === RoomSessionEvent.CREATED)
        {
            setRoomSession(event.session);
            return;
        }

        setRoomSession(null);
        setIsVisible(false);
    });

    useMessageEvent<BadgePointLimitsEvent>(BadgePointLimitsEvent, event =>
    {
        const parser = event.getParser();

        for(const data of parser.data) GetLocalization().setBadgePointLimit(data.badgeId, data.limit);
    });

    useEffect(() =>
    {
        const linkTracker: ILinkEventTracker = {
            linkReceived: url =>
            {
                const parts = url.split('/');

                if(parts.length < 2) return;

                if(parts[1] === 'show') setIsVisible(true);
                if(parts[1] === 'hide') setIsVisible(false);
                if(parts[1] === 'toggle') setIsVisible(current => !current);
            },
            eventUrlPrefix: 'inventory/'
        };

        AddEventLinkTracker(linkTracker);

        return () => RemoveLinkEventTracker(linkTracker);
    }, []);

    useEffect(() =>
    {
        setRoomPreviewer(new RoomPreviewer(GetRoomEngine(), ++RoomPreviewer.PREVIEW_COUNTER));

        return () => setRoomPreviewer(current =>
        {
            current?.dispose();

            return null;
        });
    }, []);

    useEffect(() =>
    {
        if(!isVisible && isTrading) setIsVisible(true);
    }, [ isTrading, isVisible ]);

    return <>
        { hasOpenedRef.current && <InventoryWindow visible={ isVisible && !isTrading } currentTab={ currentTab } roomSession={ roomSession } roomPreviewer={ roomPreviewer } onTabChange={ setCurrentTab } onClose={ onClose } /> }
        { isVisible && isTrading &&
            <NitroCardView uniqueKey="inventory" className="nitro-inventory" theme="primary-slim">
                <NitroCardHeaderView headerText={ LocalizeText('inventory.title') } onCloseClick={ onClose } />
                <NitroCardContentView><InventoryTradeView cancelTrade={ onClose } /></NitroCardContentView>
            </NitroCardView> }
    </>;
};
