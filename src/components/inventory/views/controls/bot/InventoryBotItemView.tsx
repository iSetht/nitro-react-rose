import { MouseEventType } from '@nitrots/nitro-renderer';
import { FC, memo, MouseEvent, PropsWithChildren, useState } from 'react';
import { attemptBotPlacement, IBotItem } from '../../../../../api';
import { LayoutAvatarImageView, LayoutGridItem } from '../../../../../common';
import { HabboSkinView } from '../../../../../truffle';

interface InventoryBotItemViewProps
{
    botItem: IBotItem;
    selected: boolean;
    unseen: boolean;
    onSelect: (item: IBotItem) => void;
}

export const InventoryBotItemView: FC<PropsWithChildren<InventoryBotItemViewProps>> = memo(function InventoryBotItemView(props)
{
    const { botItem = null, selected = false, unseen = false, onSelect, children = null, ...rest } = props;
    const [ isMouseDown, setMouseDown ] = useState(false);

    const onMouseEvent = (event: MouseEvent) =>
    {
        switch(event.type)
        {
            case MouseEventType.MOUSE_DOWN:
                onSelect(botItem);
                setMouseDown(true);
                return;
            case MouseEventType.MOUSE_UP:
                setMouseDown(false);
                return;
            case MouseEventType.ROLL_OUT:
                if(!isMouseDown || !selected) return;

                attemptBotPlacement(botItem);
                return;
            case 'dblclick':
                attemptBotPlacement(botItem);
                return;
        }
    }

    return (
        <LayoutGridItem className="inventory-thumb" itemActive={ selected } itemUnseen={ unseen } onMouseDown={ onMouseEvent } onMouseUp={ onMouseEvent } onMouseOut={ onMouseEvent } onDoubleClick={ onMouseEvent } { ...rest }>
            <HabboSkinView skin="border-5" color={ 0xCACACA } />
            <LayoutAvatarImageView figure={ botItem.botData.figure } direction={ 3 } headOnly={ true } />
            { children }
        </LayoutGridItem>
    );
});

