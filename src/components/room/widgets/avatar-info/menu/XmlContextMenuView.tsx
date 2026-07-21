import { FC, MouseEvent as ReactMouseEvent, ReactNode, useMemo, useState } from 'react';
import { HabboLayoutRuntimeController, HabboLayoutRuntimeProvider } from '../../../../../common/habbo';
import { ContextMenuView } from '../../context-menu/ContextMenuView';
import { MinimizedMenuView } from '../layouts/MinimizedMenuView';

export interface XmlContextLayoutProps
{
    className?: string;
    slots?: Partial<Record<string, ReactNode>>;
    visibility?: Partial<Record<string, boolean>>;
    captions?: Partial<Record<string, string>>;
    itemListOrder?: Partial<Record<string, string[]>>;
    onAction?: (name: string, event: ReactMouseEvent<HTMLElement>) => void;
    onClose?: () => void;
}

interface XmlContextMenuViewProps
{
    objectId: number;
    category: number;
    userType?: number;
    width: number;
    listHeight: number;
    layout: FC<XmlContextLayoutProps>;
    visibility: Partial<Record<string, boolean>>;
    captions?: Partial<Record<string, string>>;
    itemListOrder?: Partial<Record<string, string[]>>;
    slots?: Partial<Record<string, ReactNode>>;
    enabled?: Partial<Record<string, boolean>>;
    selected?: Partial<Record<string, boolean>>;
    appendedSlots?: Partial<Record<string, ReactNode>>;
    fades?: boolean;
    canMinimize?: boolean;
    onAction: (name: string) => void;
    onClose: () => void;
}

export const xmlMenuListHeight = (...rowHeights: number[]) => rowHeights.reduce((total, height) => total + height, 0) + Math.max(0, rowHeights.length - 1);

export const xmlMenuVisibility = (allActions: readonly string[], visibleActions: readonly string[]) =>
{
    const visible = new Set(visibleActions);

    return allActions.reduce<Partial<Record<string, boolean>>>((result, name) =>
    {
        result[name] = visible.has(name);

        return result;
    }, {});
};

export const XmlContextMenuView: FC<XmlContextMenuViewProps> = props =>
{
    const { objectId, category, userType = -1, width, listHeight, layout: Layout, visibility, captions = {}, itemListOrder = {}, slots = {}, enabled = {}, selected = {}, appendedSlots = {}, fades = false, canMinimize = true, onAction, onClose } = props;
    const [ minimized, setMinimized ] = useState(false);
    const controller = useMemo<HabboLayoutRuntimeController>(() => ({
        rootSize: minimized ? { width: 45, height: 35 } : { width, height: listHeight + 60 },
        geometryOverrides: { '0': { x: 0, y: 0 }},
        hoverColors: { minimize: 0x47A3CC },
        enabled,
        selected,
        appendedSlots,
        resizable: false
    }), [ appendedSlots, enabled, listHeight, minimized, selected, width ]);
    const handleAction = (name: string) =>
    {
        if(name === 'minimize' && canMinimize)
        {
            setMinimized(value => !value);
            return;
        }

        onAction(name);
    };

    return <ContextMenuView objectId={ objectId } category={ category } userType={ userType } fades={ fades } classNames={ [ 'xml-context-menu' ] } onClose={ onClose }>
        <HabboLayoutRuntimeProvider controller={ controller }>
            { minimized
                ? <MinimizedMenuView className="avatar-menu-xml-layout" onAction={ handleAction } />
                : <Layout className="avatar-menu-xml-layout" visibility={ { ...visibility, arrow_left: false, arrow_right: false } } captions={ captions } itemListOrder={ itemListOrder } slots={ slots } onAction={ handleAction } onClose={ onClose } /> }
        </HabboLayoutRuntimeProvider>
    </ContextMenuView>;
};
