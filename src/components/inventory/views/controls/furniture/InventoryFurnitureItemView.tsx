import { MouseEventType } from '@nitrots/nitro-renderer';
import { FC, memo, MouseEvent, useState } from 'react';
import { attemptItemPlacement, GroupItem } from '../../../../../api';
import { LayoutGridItem } from '../../../../../common';
import { HabboSkinView, TruffleTextView, VOLTER_REGULAR } from '../../../../../truffle';

interface InventoryFurnitureItemViewProps
{
    groupItem: GroupItem;
    selected: boolean;
    onSelect: (item: GroupItem) => void;
}

export const InventoryFurnitureItemView: FC<InventoryFurnitureItemViewProps> = memo(function InventoryFurnitureItemView(props)
{
    const { groupItem = null, selected = false, onSelect, ...rest } = props;
    const [ isMouseDown, setMouseDown ] = useState(false);

    const onMouseEvent = (event: MouseEvent) =>
    {
        switch(event.type)
        {
            case MouseEventType.MOUSE_DOWN:
                onSelect(groupItem);
                setMouseDown(true);
                return;
            case MouseEventType.MOUSE_UP:
                setMouseDown(false);
                return;
            case MouseEventType.ROLL_OUT:
                if(!isMouseDown || !selected) return;

                attemptItemPlacement(groupItem);
                return;
            case 'dblclick':
                attemptItemPlacement(groupItem);
                return;
        }
    }

    const count = groupItem.getUnlockedCount();

    return (
        <LayoutGridItem className={ `inventory-thumb ${ !count ? 'opacity-0-5' : '' }` } itemCount={ groupItem.getUnlockedCount() } itemCountMinimum={ 999999 } itemActive={ selected } itemUniqueNumber={ groupItem.stuffData.uniqueNumber } itemUnseen={ groupItem.hasUnseenItems } onMouseDown={ onMouseEvent } onMouseUp={ onMouseEvent } onMouseOut={ onMouseEvent } onDoubleClick={ onMouseEvent } { ...rest }>
            <HabboSkinView skin="border-5" color={ 0xCACACA } />
            <div className="inventory-thumb-image" style={ { backgroundImage: `url(${ groupItem.iconUrl })` } } />
            { (count > 1) && <div className="inventory-thumb-count"><TruffleTextView text={ count } format={ VOLTER_REGULAR } color={ 0x2F6982 } /></div> }
        </LayoutGridItem>
    );
});

