import { FurniCategory, GetRoomEngine, GetSessionDataManager, GroupItem } from '../../../../../api';

interface SearchableStuffData
{
    chestName?: string;
    getJSONValue?: (key: string) => string;
}

export const ROOM_LAYOUT_CATEGORIES = [ FurniCategory.WALL_PAPER, FurniCategory.FLOOR, FurniCategory.LANDSCAPE ];

export const getFurnitureDescription = (item: GroupItem) =>
{
    const furnitureItem = item?.getLastItem();

    if(!furnitureItem) return '';

    const stuffData = furnitureItem.stuffData as unknown as SearchableStuffData;

    if(item.isWallItem && (GetRoomEngine().getFurnitureWallName(furnitureItem.type) === 'external_image_wallitem')) return stuffData.getJSONValue?.('m') || '';

    const furnitureData = item.isWallItem ? GetSessionDataManager().getWallItemData(item.type) : GetSessionDataManager().getFloorItemData(item.type);

    return furnitureData?.description || item.description || '';
};

export const getFurnitureChestName = (item: GroupItem) => ((item.stuffData as unknown as SearchableStuffData).chestName || '');

export const passesFurnitureTypeFilter = (item: GroupItem, filter: string) =>
{
    if(filter === 'any') return true;

    const furnitureItem = item.getLastItem();
    const furnitureData = item.isWallItem ? GetSessionDataManager().getWallItemData(item.type) : GetSessionDataManager().getFloorItemData(item.type);
    const className = furnitureData?.className || '';

    switch(filter)
    {
        case 'sittable': return !!furnitureData?.canSitOn;
        case 'layable': return !!furnitureData?.canLayOn;
        case 'ltd': return item.stuffData.uniqueNumber > 0;
        case 'wired': return className.startsWith('wf_');
        case 'credit_furni': return (item.category === 12) || className.startsWith('CF_');
        case 'clothes': return item.category === 23;
        case 'pet_food': return className.startsWith('petfood') || (furnitureData?.furniLine === 'pet_food');
        case 'tradable': return !!furnitureItem?.isTradable;
        case 'non_tradable': return !furnitureItem?.isTradable;
        case 'recyclable': return !!furnitureItem?.recyclable;
        case 'windows': return className.startsWith('window_') || (furnitureData?.furniLine === 'windows');
        case 'dimmers': return className.startsWith('dimmer_') || (furnitureData?.furniLine === 'dimmers');
        case 'stickies': return item.category === FurniCategory.POST_IT;
        case 'paintings': return className.startsWith('diamond_painting');
        case 'floors': return item.category === FurniCategory.FLOOR;
        case 'wallpapers': return item.category === FurniCategory.WALL_PAPER;
        case 'landscape': return item.category === FurniCategory.LANDSCAPE;
        default: return true;
    }
};

export const getFurnitureTypeFilterIds = (mainFilter: string) =>
{
    if(mainFilter === 'wall_items') return [ 'any', 'windows', 'dimmers', 'stickies', 'paintings', 'collectibles', 'tradable', 'non_tradable', 'recyclable' ];
    if(mainFilter === 'room_layout') return [ 'any', 'floors', 'wallpapers', 'landscape' ];

    return [ 'any', 'sittable', 'layable', 'tiles_or_rugs', 'ltd', 'wired', 'credit_furni', 'clothes', 'pet_food', 'collectibles', 'tradable', 'non_tradable', 'recyclable' ];
};

