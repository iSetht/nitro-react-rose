import { RoomObjectCategory } from '@nitrots/nitro-renderer';
import { Dispatch, FC, SetStateAction } from 'react';
import { HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { ContextMenuView } from '../../context-menu/ContextMenuView';
import { ContextMenuWidgetView as DecoratingMenuLayout } from '../layouts/ContextMenuWidgetViewDecorating';

interface AvatarInfoWidgetDecorateViewProps
{
    userId: number;
    userName: string;
    roomIndex: number;
    setIsDecorating: Dispatch<SetStateAction<boolean>>;
}

export const AvatarInfoWidgetDecorateView: FC<AvatarInfoWidgetDecorateViewProps> = props =>
{
    const { roomIndex = -1, setIsDecorating = null } = props;

    return <ContextMenuView objectId={ roomIndex } category={ RoomObjectCategory.UNIT } classNames={ [ 'xml-context-menu' ] } onClose={ null }>
        <HabboLayoutRuntimeProvider controller={ { rootSize: { width: 115, height: 49 }, geometryOverrides: { '0': { x: 0, y: 0 }}, resizable: false } }>
            <DecoratingMenuLayout className="avatar-menu-xml-layout" visibility={ { decorate: true } } onAction={ name => name === 'decorate' && setIsDecorating(false) } />
        </HabboLayoutRuntimeProvider>
    </ContextMenuView>;
};
