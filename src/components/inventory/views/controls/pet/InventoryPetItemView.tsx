import { MouseEventType } from '@nitrots/nitro-renderer';
import { FC, memo, MouseEvent, PropsWithChildren, useState } from 'react';
import { attemptPetPlacement, IPetItem } from '../../../../../api';
import { LayoutGridItem, LayoutPetImageView } from '../../../../../common';
import { HabboSkinView } from '../../../../../truffle';

interface InventoryPetItemViewProps
{
    petItem: IPetItem;
    selected: boolean;
    unseen: boolean;
    onSelect: (item: IPetItem) => void;
}

export const InventoryPetItemView: FC<PropsWithChildren<InventoryPetItemViewProps>> = memo(function InventoryPetItemView(props)
{
    const { petItem = null, selected = false, unseen = false, onSelect, children = null, ...rest } = props;
    const [ isMouseDown, setMouseDown ] = useState(false);

    const onMouseEvent = (event: MouseEvent) =>
    {
        switch(event.type)
        {
            case MouseEventType.MOUSE_DOWN:
                onSelect(petItem);
                setMouseDown(true);
                return;
            case MouseEventType.MOUSE_UP:
                setMouseDown(false);
                return;
            case MouseEventType.ROLL_OUT:
                if(!isMouseDown || !selected) return;

                attemptPetPlacement(petItem);
                return;
            case 'dblclick':
                attemptPetPlacement(petItem);
                return;
        }
    }

    return (
        <LayoutGridItem className="inventory-thumb" itemActive={ selected } itemUnseen={ unseen } onMouseDown={ onMouseEvent } onMouseUp={ onMouseEvent } onMouseOut={ onMouseEvent } onDoubleClick={ onMouseEvent } { ...rest }>
            <HabboSkinView skin="border-5" color={ 0xCACACA } />
            <LayoutPetImageView figure={ petItem.petData.figureData.figuredata } direction={ 3 } headOnly={ true } />
            { children }
        </LayoutGridItem>
    );
});

