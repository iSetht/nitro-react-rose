import { FC, memo, useCallback, useMemo } from 'react';
import { LocalizeBadgeName, UnseenItemCategory } from '../../../api';
import { useInventoryBadges, useInventoryBots, useInventoryFurni, useInventoryPets, useInventoryUnseenTracker } from '../../../hooks';
import { InventoryGridView, InventorySearchView, InventorySelectView } from './controls/InventoryFlashControls';
import { InventoryBadgeItemView } from './controls/badge/InventoryBadgeItemView';
import { InventoryBotItemView } from './controls/bot/InventoryBotItemView';
import { InventoryFurnitureItemView } from './controls/furniture/InventoryFurnitureItemView';
import { getFurnitureChestName, getFurnitureDescription, passesFurnitureTypeFilter, ROOM_LAYOUT_CATEGORIES } from './controls/furniture/InventoryFurnitureUtilities';
import { InventoryPetItemView } from './controls/pet/InventoryPetItemView';

interface InventoryFurnitureGridSlotProps
{
    searchValue: string;
    mainFilter: string;
    typeFilter: string;
}

export const InventoryFurnitureGridSlot: FC<InventoryFurnitureGridSlotProps> = memo(function InventoryFurnitureGridSlot({ searchValue, mainFilter, typeFilter })
{
    const { groupItems = [], selectedItem = null, setSelectedItem = null } = useInventoryFurni();
    const items = useMemo(() =>
    {
        const search = searchValue.trim().toLocaleLowerCase();

        return groupItems.filter(item =>
        {
            const matchesSearch = !search || item.name.toLocaleLowerCase().includes(search) || getFurnitureDescription(item).toLocaleLowerCase().includes(search) || getFurnitureChestName(item).toLocaleLowerCase().includes(search);

            if(!matchesSearch) return false;
            if(mainFilter === 'wall_items' && (!item.isWallItem || ROOM_LAYOUT_CATEGORIES.includes(item.category))) return false;
            if(mainFilter === 'floor_items' && item.isWallItem) return false;
            if(mainFilter === 'room_layout' && !ROOM_LAYOUT_CATEGORIES.includes(item.category)) return false;
            if(!passesFurnitureTypeFilter(item, typeFilter)) return false;

            return true;
        });
    }, [ groupItems, mainFilter, searchValue, typeFilter ]);
    const renderItem = useCallback(item => <InventoryFurnitureItemView groupItem={ item } selected={ item === selectedItem } onSelect={ setSelectedItem } />, [ selectedItem, setSelectedItem ]);
    const getKey = useCallback((item, index: number) => `${ item.type }:${ item.category }:${ index }`, []);

    return <InventoryGridView
        items={ items }
        renderItem={ renderItem }
        getKey={ getKey }
        className="inventory-grid-slot"
        pageSize={ 200 }
        columns={ 6 }
        resetKey={ `${ searchValue }:${ mainFilter }:${ typeFilter }` } />;
});

interface InventoryPetGridSlotProps
{
    searchValue: string;
    typeFilter: string;
}

const InventoryPetGridSlot: FC<InventoryPetGridSlotProps> = memo(function InventoryPetGridSlot({ searchValue, typeFilter })
{
    const { petItems = [], selectedPet = null, setSelectedPet = null } = useInventoryPets();
    const { isUnseen = null } = useInventoryUnseenTracker();
    const items = useMemo(() => petItems.filter(item =>
        (!searchValue || item.petData.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) &&
        ((typeFilter === '-1') || (item.petData.typeId === parseInt(typeFilter)))), [ petItems, searchValue, typeFilter ]);
    const renderItem = useCallback(item => <InventoryPetItemView petItem={ item } selected={ item === selectedPet } unseen={ isUnseen(UnseenItemCategory.PET, item.petData.id) } onSelect={ setSelectedPet } />, [ isUnseen, selectedPet, setSelectedPet ]);
    const getKey = useCallback(item => item.petData.id, []);

    return <InventoryGridView items={ items } renderItem={ renderItem } getKey={ getKey } columns={ 5 } showPaging={ false } resetKey={ `${ searchValue }:${ typeFilter }` } />;
});

const InventoryBotGridSlot: FC = memo(function InventoryBotGridSlot()
{
    const { botItems = [], selectedBot = null, setSelectedBot = null } = useInventoryBots();
    const { isUnseen = null } = useInventoryUnseenTracker();
    const renderItem = useCallback(item => <InventoryBotItemView botItem={ item } selected={ item === selectedBot } unseen={ isUnseen(UnseenItemCategory.BOT, item.botData.id) } onSelect={ setSelectedBot } />, [ isUnseen, selectedBot, setSelectedBot ]);
    const getKey = useCallback(item => item.botData.id, []);

    return <InventoryGridView items={ botItems } renderItem={ renderItem } getKey={ getKey } columns={ 5 } showPaging={ false } />;
});

interface InventoryPetOrBotGridSlotProps extends InventoryPetGridSlotProps
{
    currentTab: string;
}

export const InventoryPetOrBotGridSlot: FC<InventoryPetOrBotGridSlotProps> = memo(function InventoryPetOrBotGridSlot({ currentTab, searchValue, typeFilter })
{
    const botsVisible = currentTab === 'inventory.bots';

    return (
        <>
            <div className={ `inventory-retained-grid ${ botsVisible ? 'is-hidden' : '' }` } aria-hidden={ botsVisible }><InventoryPetGridSlot searchValue={ searchValue } typeFilter={ typeFilter } /></div>
            <div className={ `inventory-retained-grid ${ botsVisible ? '' : 'is-hidden' }` } aria-hidden={ !botsVisible }><InventoryBotGridSlot /></div>
        </>
    );
});

interface InventoryBadgeGridSlotProps
{
    searchValue: string;
    badgeFilter: string;
}

export const InventoryBadgeGridSlot: FC<InventoryBadgeGridSlotProps> = memo(function InventoryBadgeGridSlot({ searchValue, badgeFilter })
{
    const { badgeCodes = [], selectedBadgeCode = null, setSelectedBadgeCode = null, isWearingBadge = null, toggleBadge = null, getBadgeId = null } = useInventoryBadges();
    const { isUnseen = null } = useInventoryUnseenTracker();
    const items = useMemo(() => badgeCodes.filter(badgeCode =>
        !isWearingBadge(badgeCode) &&
        (!searchValue || LocalizeBadgeName(badgeCode).toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) &&
        ((badgeFilter === 'all') || ((badgeFilter === 'achievements') === badgeCode.startsWith('ACH_')))), [ badgeCodes, badgeFilter, isWearingBadge, searchValue ]);
    const renderItem = useCallback(code => <InventoryBadgeItemView badgeCode={ code } selected={ code === selectedBadgeCode } unseen={ isUnseen(UnseenItemCategory.BADGE, getBadgeId(code)) } onSelect={ setSelectedBadgeCode } onToggle={ toggleBadge } />, [ getBadgeId, isUnseen, selectedBadgeCode, setSelectedBadgeCode, toggleBadge ]);
    const getKey = useCallback(code => code, []);

    return <InventoryGridView items={ items } renderItem={ renderItem } getKey={ getKey } columns={ 7 } resetKey={ `${ searchValue }:${ badgeFilter }` } />;
});

export const InventoryActiveBadgeGridSlot: FC = memo(function InventoryActiveBadgeGridSlot()
{
    const { activeBadgeCodes = [], selectedBadgeCode = null, setSelectedBadgeCode = null, toggleBadge = null, getBadgeId = null } = useInventoryBadges();
    const { isUnseen = null } = useInventoryUnseenTracker();
    const renderItem = useCallback(code => <InventoryBadgeItemView badgeCode={ code } selected={ code === selectedBadgeCode } unseen={ isUnseen(UnseenItemCategory.BADGE, getBadgeId(code)) } onSelect={ setSelectedBadgeCode } onToggle={ toggleBadge } />, [ getBadgeId, isUnseen, selectedBadgeCode, setSelectedBadgeCode, toggleBadge ]);
    const getKey = useCallback(code => code, []);

    return <InventoryGridView items={ activeBadgeCodes } renderItem={ renderItem } getKey={ getKey } columns={ 3 } showPaging={ false } />;
});

export const InventorySearchSlot: FC<{ value: string; onChange: (value: string) => void }> = ({ value, onChange }) => <InventorySearchView value={ value } onChange={ onChange } renderSkin={ false } />;

interface InventorySelectSlotProps
{
    value: string;
    onChange?: (value: string) => void;
    options: { value: string; label: string }[];
}

export const InventorySelectSlot: FC<InventorySelectSlotProps> = ({ value, onChange, options }) => <InventorySelectView
    value={ value }
    onChange={ onChange }
    options={ options } />;

