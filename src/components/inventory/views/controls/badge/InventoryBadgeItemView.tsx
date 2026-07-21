import { FC, memo, PropsWithChildren } from 'react';
import { LayoutBadgeImageView, LayoutGridItem } from '../../../../../common';
import { HabboSkinView } from '../../../../../truffle';

interface InventoryBadgeItemViewProps
{
    badgeCode: string;
    selected: boolean;
    unseen: boolean;
    onSelect: (badgeCode: string) => void;
    onToggle: (badgeCode: string) => void;
}

export const InventoryBadgeItemView: FC<PropsWithChildren<InventoryBadgeItemViewProps>> = memo(function InventoryBadgeItemView(props)
{
    const { badgeCode = null, selected = false, unseen = false, onSelect, onToggle, children = null, ...rest } = props;

    return (
        <LayoutGridItem className="inventory-thumb" itemActive={ selected } itemUnseen={ unseen } onMouseDown={ () => onSelect(badgeCode) } onDoubleClick={ () => onToggle(badgeCode) } { ...rest }>
            <HabboSkinView skin="border-5" color={ 0xCACACA } />
            <LayoutBadgeImageView badgeCode={ badgeCode } />
            { children }
        </LayoutGridItem>
    );
});

