import type { TruffleBuffer } from 'truffle-text';
import { getTruffle } from 'truffle-text/react';
import { createPortal } from 'react-dom';
import { ChangeEvent, FC, Fragment, KeyboardEvent as ReactKeyboardEvent, memo, MouseEvent as ReactMouseEvent, ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { LocalizeText } from '../../../../api';
import { measureHabboText } from '../../../../common/habbo';
import { HabboSkinView, TruffleTextView, VOLTER_REGULAR } from '../../../../truffle';

const INVENTORY_TEXT_FIELD_WIDTH = 122;
const INVENTORY_TEXT_FIELD_HEIGHT = 15;
const INVENTORY_TEXT_GUTTER = 2;
const INVENTORY_GRID_CELL_SIZE = 42;
const INVENTORY_GRID_GAP = 2;
const INVENTORY_GRID_ROW_PITCH = INVENTORY_GRID_CELL_SIZE + INVENTORY_GRID_GAP;

const drawBuffer = (context: CanvasRenderingContext2D, buffer: TruffleBuffer, x: number, y: number) =>
{
    const source = document.createElement('canvas');

    source.width = buffer.width;
    source.height = buffer.height;
    source.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(buffer.data), buffer.width, buffer.height), 0, 0);
    context.drawImage(source, x, y);
}

interface InventoryEditableTextViewProps
{
    value: string;
    inputRef: { current: HTMLInputElement };
    focused: boolean;
    selectionStart: number;
    selectionEnd: number;
    caretPosition: number;
    horizontalOffset: number;
    onHorizontalOffsetChange: (offset: number) => void;
}

const InventoryEditableTextView: FC<InventoryEditableTextViewProps> = props =>
{
    const { value, inputRef, focused, selectionStart, selectionEnd, caretPosition, horizontalOffset, onHorizontalOffsetChange } = props;
    const canvasRef = useRef<HTMLCanvasElement>();
    const rendered = useMemo(() =>
    {
        const truffle = getTruffle();

        if(!truffle) return null;

        const safeStart = Math.max(0, Math.min(selectionStart, value.length));
        const safeEnd = Math.max(safeStart, Math.min(selectionEnd, value.length));
        const safeCaret = Math.max(0, Math.min(caretPosition, value.length));
        const prefixWidth = truffle.measure(value.slice(0, safeStart), 'il_regular').textWidth;
        const selectionWidth = truffle.measure(value.slice(0, safeEnd), 'il_regular').textWidth - prefixWidth;

        return {
            normal: value ? truffle.renderToBuffer(value, 'il_regular') : null,
            selected: value ? truffle.renderToBuffer(value, 'il_regular', { color: 0xFFFFFF }) : null,
            caret: truffle.measure(value.slice(0, safeCaret), 'il_regular').textWidth + (safeCaret ? 2 : 0),
            selectionStart: prefixWidth,
            selectionWidth: Math.max(0, selectionWidth)
        };
    }, [ caretPosition, selectionEnd, selectionStart, value ]);

    useLayoutEffect(() =>
    {
        if(!rendered) return;

        const innerWidth = INVENTORY_TEXT_FIELD_WIDTH - (INVENTORY_TEXT_GUTTER * 2);
        let nextOffset = horizontalOffset;

        if(rendered.caret - nextOffset > innerWidth) nextOffset = rendered.caret - innerWidth;
        if(rendered.caret - nextOffset < 0) nextOffset = rendered.caret;
        if(!rendered.normal || rendered.normal.layout.textWidth <= innerWidth) nextOffset = 0;

        nextOffset = Math.max(0, Math.round(nextOffset));

        if(nextOffset !== horizontalOffset) onHorizontalOffsetChange(nextOffset);
    }, [ horizontalOffset, onHorizontalOffsetChange, rendered ]);

    useLayoutEffect(() =>
    {
        const canvas = canvasRef.current;

        if(!canvas || !rendered) return;

        const context = canvas.getContext('2d');
        const textX = INVENTORY_TEXT_GUTTER - horizontalOffset;
        const selectionX = Math.round(textX + rendered.selectionStart);
        const selectionWidth = Math.round(rendered.selectionWidth);
        const caretX = Math.round(textX + rendered.caret);
        let caretVisible = true;

        const draw = () =>
        {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.save();
            context.beginPath();
            context.rect(INVENTORY_TEXT_GUTTER, 0, INVENTORY_TEXT_FIELD_WIDTH - (INVENTORY_TEXT_GUTTER * 2), INVENTORY_TEXT_FIELD_HEIGHT);
            context.clip();
            if(rendered.normal) drawBuffer(context, rendered.normal, textX, 0);

            if(focused && selectionWidth)
            {
                context.fillStyle = '#3875d7';
                context.fillRect(selectionX, 1, selectionWidth, 13);
                context.save();
                context.beginPath();
                context.rect(selectionX, 0, selectionWidth, INVENTORY_TEXT_FIELD_HEIGHT);
                context.clip();
                if(rendered.selected) drawBuffer(context, rendered.selected, textX, 0);
                context.restore();
            }

            if(focused && !selectionWidth && caretVisible)
            {
                context.fillStyle = '#000000';
                context.fillRect(caretX, 2, 1, 11);
            }

            context.restore();
        }

        draw();

        if(!focused || selectionWidth) return;

        const interval = window.setInterval(() =>
        {
            caretVisible = !caretVisible;
            draw();
        }, 500);

        return () => window.clearInterval(interval);
    }, [ focused, horizontalOffset, rendered ]);

    return <canvas ref={ canvasRef } className="inventory-search-canvas" width={ INVENTORY_TEXT_FIELD_WIDTH } height={ INVENTORY_TEXT_FIELD_HEIGHT } aria-hidden="true" onMouseDown={ () => inputRef.current?.focus() } />;
}

interface InventorySearchViewProps
{
    value: string;
    onChange: (value: string) => void;
    renderSkin?: boolean;
}

export const InventorySearchView: FC<InventorySearchViewProps> = props =>
{
    const { value, onChange, renderSkin = true } = props;
    const inputRef = useRef<HTMLInputElement>();
    const [ draft, setDraft ] = useState(value);
    const [ focused, setFocused ] = useState(false);
    const [ selection, setSelection ] = useState({ start: value.length, end: value.length, caret: value.length });
    const [ horizontalOffset, setHorizontalOffset ] = useState(0);
    const horizontalOffsetRef = useRef(horizontalOffset);
    horizontalOffsetRef.current = horizontalOffset;

    useEffect(() =>
    {
        setDraft(value);
        setSelection({ start: value.length, end: value.length, caret: value.length });
    }, [ value ]);

    const updateSelection = useCallback(() =>
    {
        const input = inputRef.current;

        if(!input) return;

        const start = input.selectionStart ?? 0;
        const end = input.selectionEnd ?? 0;

        setSelection({ start, end, caret: input.selectionDirection === 'backward' ? start : end });
    }, []);

    const updateDraft = (event: ChangeEvent<HTMLInputElement>) =>
    {
        setDraft(event.target.value);
        window.requestAnimationFrame(updateSelection);
    };

    const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) =>
    {
        if(event.key === 'Enter')
        {
            event.preventDefault();
            onChange(draft);
        }
        else if(event.key === 'Escape')
        {
            event.preventDefault();
            setDraft('');
            setSelection({ start: 0, end: 0, caret: 0 });
            onChange('');
        }
    }

    const getCharacterAtClientX = useCallback((clientX: number) =>
    {
        const input = inputRef.current;
        const truffle = getTruffle();

        if(!input || !truffle) return 0;

        const targetX = clientX - input.getBoundingClientRect().left - INVENTORY_TEXT_GUTTER + horizontalOffsetRef.current;
        const characters = Array.from(draft);
        let previousWidth = 0;

        for(let index = 1; index <= characters.length; index++)
        {
            const prefix = characters.slice(0, index).join('');
            const width = truffle.measure(prefix, 'il_regular').textWidth;

            if(targetX < previousWidth + ((width - previousWidth) / 2)) return characters.slice(0, index - 1).join('').length;

            previousWidth = width;
        }

        return draft.length;
    }, [ draft ]);

    const onInputMouseDown = (event: ReactMouseEvent<HTMLInputElement>) =>
    {
        event.preventDefault();
        inputRef.current?.focus();

        const clickedIndex = getCharacterAtClientX(event.clientX);
        const anchor = event.shiftKey ? selection.start : clickedIndex;
        const applySelection = (focus: number) =>
        {
            const start = Math.min(anchor, focus);
            const end = Math.max(anchor, focus);

            inputRef.current?.setSelectionRange(start, end, focus < anchor ? 'backward' : 'forward');
            setSelection({ start, end, caret: focus });
        };
        const onMouseMove = (moveEvent: MouseEvent) => applySelection(getCharacterAtClientX(moveEvent.clientX));
        const onMouseUp = () =>
        {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        applySelection(clickedIndex);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    const clear = () =>
    {
        setDraft('');
        setSelection({ start: 0, end: 0, caret: 0 });
        onChange('');
        inputRef.current?.focus();
    }

    return (
        <div className="inventory-search">
            <div className="inventory-search-field">
                { renderSkin && <HabboSkinView skin="border-white" /> }
                <InventoryEditableTextView value={ draft } inputRef={ inputRef } focused={ focused } selectionStart={ selection.start } selectionEnd={ selection.end } caretPosition={ selection.caret } horizontalOffset={ horizontalOffset } onHorizontalOffsetChange={ setHorizontalOffset } />
                <input ref={ inputRef } aria-label={ LocalizeText('generic.search') } value={ draft } onChange={ updateDraft } onKeyDown={ onKeyDown } onKeyUp={ updateSelection } onSelect={ updateSelection } onMouseDown={ onInputMouseDown } onFocus={ () =>
                {
                    setFocused(true);
                    updateSelection();
                } } onBlur={ () => setFocused(false) } />
            </div>
            { draft && <button className="inventory-search-clear" type="button" aria-label="Clear" onMouseDown={ event => event.preventDefault() } onClick={ clear } /> }
        </div>
    );
}

interface InventorySelectViewProps
{
    value: string;
    options: { value: string; label: string }[];
    onChange?: (value: string) => void;
    family?: 'blue' | 'ubuntu';
}

const InventorySelectOptionView: FC<{ label: string; selected: boolean; family: 'blue' | 'ubuntu'; onClick: () => void }> = props =>
{
    const { label, selected, family, onClick } = props;
    const [ hovering, setHovering ] = useState(false);
    const ubuntu = family === 'ubuntu';

    return (
        <button type="button" className={ selected ? 'selected' : '' } onMouseEnter={ () => setHovering(true) } onMouseLeave={ () => setHovering(false) } onClick={ onClick }>
            <HabboSkinView skin={ ubuntu ? 'dropmenu-item-3' : 'dropmenu-item' } state={ hovering ? 'hovering' : (selected ? 'selected' : 'default') } />
            <TruffleTextView text={ label } format={ ubuntu ? 'u_regular' : VOLTER_REGULAR } />
        </button>
    );
}

export const InventorySelectView: FC<InventorySelectViewProps> = props =>
{
    const { value, options, onChange = null, family = 'blue' } = props;
    const [ isOpen, setIsOpen ] = useState(false);
    const [ menuPosition, setMenuPosition ] = useState({ left: 0, top: 0, width: 119, height: 21 });
    const elementRef = useRef<HTMLDivElement>();
    const menuRef = useRef<HTMLDivElement>();
    const optionsRef = useRef(options);
    const openedOnMouseDownRef = useRef(false);
    optionsRef.current = options;
    const optionSignature = options.map(option => `${ option.value }\u0000${ option.label }`).join('\u0001');
    const label = options.find(option => option.value === value)?.label || options[0]?.label || '';
    const toggleMenu = useCallback(() => setIsOpen(current => !current), []);

    const positionMenu = useCallback(() =>
    {
        const element = elementRef.current;

        if(!element) return;

        const currentOptions = optionsRef.current;
        const bounds = element.getBoundingClientRect();
        const truffle = getTruffle();
        const textFormat = family === 'ubuntu' ? 'u_regular' : VOLTER_REGULAR;
        const itemHeight = family === 'ubuntu' ? 19 : 15;
        const naturalWidth = truffle ? Math.max(bounds.width, ...currentOptions.map(option => (measureHabboText(option.label.slice(0, 203), textFormat)?.textWidth || 0) + 12)) : bounds.width;
        const naturalHeight = Math.max(bounds.height, (currentOptions.length * itemHeight) + 7);
        const height = Math.min(naturalHeight, Math.max(21, window.innerHeight - 30));
        const top = Math.max(0, Math.min(bounds.top, window.innerHeight - height));
        const width = Math.min(naturalWidth, window.innerWidth);
        const left = Math.max(0, Math.min(bounds.left, window.innerWidth - width));

        setMenuPosition({ left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) });
    }, [ family ]);

    useLayoutEffect(() =>
    {
        if(!isOpen) return;

        positionMenu();

        const close = (event: MouseEvent) =>
        {
            const target = event.target as Node;

            if(!elementRef.current?.contains(target) && !menuRef.current?.contains(target)) setIsOpen(false);
        };
        const deactivate = () => setIsOpen(false);

        document.addEventListener('mousedown', close);
        window.addEventListener('blur', deactivate);
        window.addEventListener('resize', positionMenu);
        window.addEventListener('scroll', positionMenu, true);

        return () =>
        {
            document.removeEventListener('mousedown', close);
            window.removeEventListener('blur', deactivate);
            window.removeEventListener('resize', positionMenu);
            window.removeEventListener('scroll', positionMenu, true);
        };
    }, [ isOpen, optionSignature, positionMenu ]);

    const menu = isOpen && createPortal(
        <div ref={ menuRef } className={ `inventory-select-menu inventory-select-portal family-${ family }` } style={ menuPosition }>
            <HabboSkinView skin={ family === 'ubuntu' ? 'dropmenu-list-3' : 'dropmenu-list' } />
            <div className="inventory-select-options">
                { options.map(option =>
                    <InventorySelectOptionView label={ option.label } selected={ option.value === value } family={ family } key={ option.value } onClick={ () =>
                    {
                        onChange?.(option.value);
                        setIsOpen(false);
                    } } />) }
            </div>
        </div>, document.body);

    return (
        <div ref={ elementRef } className={ `inventory-select ${ isOpen ? 'open' : '' }` }>
            <HabboSkinView skin={ family === 'ubuntu' ? 'dropmenu-3' : 'dropmenu' } />
            <div className="inventory-select-text"><TruffleTextView text={ label } format={ family === 'ubuntu' ? 'u_regular' : VOLTER_REGULAR } /></div>
            <button
                type="button"
                className="inventory-select-toggle"
                aria-label={ label }
                aria-expanded={ isOpen }
                onMouseDown={ event =>
                {
                    if(event.button !== 0) return;

                    event.preventDefault();
                    event.stopPropagation();
                    openedOnMouseDownRef.current = true;
                    toggleMenu();
                } }
                onClick={ event =>
                {
                    event.stopPropagation();

                    if(openedOnMouseDownRef.current)
                    {
                        openedOnMouseDownRef.current = false;
                        return;
                    }

                    toggleMenu();
                } } />
            { menu }
        </div>
    );
}

interface InventoryScrollbarViewProps
{
    targetRef: { current: HTMLDivElement };
    contentLength: number;
}

type ScrollState = 'default' | 'hovering' | 'pressed' | 'disabled';

const InventoryScrollbarButton: FC<{ className: string; skin: 'scroll-up' | 'scroll-down'; disabled: boolean; onClick: () => void }> = props =>
{
    const { className, skin, disabled, onClick } = props;
    const [ state, setState ] = useState<ScrollState>('default');

    return <button className={ className } type="button" disabled={ disabled } onMouseEnter={ () => setState('hovering') } onMouseLeave={ () => setState('default') } onMouseDown={ () => setState('pressed') } onMouseUp={ () => setState('hovering') } onClick={ onClick }><HabboSkinView skin={ skin } state={ disabled ? 'disabled' : state } /></button>;
}

const InventoryScrollbarView: FC<InventoryScrollbarViewProps> = props =>
{
    const { targetRef, contentLength } = props;
    const [ metrics, setMetrics ] = useState({ clientHeight: 0, scrollHeight: 0, scrollTop: 0 });
    const [ thumbState, setThumbState ] = useState<ScrollState>('default');

    const update = useCallback(() =>
    {
        const target = targetRef.current;

        if(!target) return;

        setMetrics({ clientHeight: target.clientHeight, scrollHeight: target.scrollHeight, scrollTop: target.scrollTop });
    }, [ targetRef ]);

    useLayoutEffect(() =>
    {
        const target = targetRef.current;

        if(!target) return;

        const observer = new ResizeObserver(update);

        observer.observe(target);
        if(target.firstElementChild) observer.observe(target.firstElementChild);
        target.addEventListener('scroll', update);
        update();

        return () =>
        {
            observer.disconnect();
            target.removeEventListener('scroll', update);
        };
    }, [ targetRef, contentLength, update ]);

    const disabled = metrics.scrollHeight <= metrics.clientHeight;

    if(disabled) return null;

    const trackHeight = Math.max(0, metrics.clientHeight - 32);
    const thumbHeight = Math.max(12, Math.floor(trackHeight * metrics.clientHeight / metrics.scrollHeight));
    const travel = Math.max(0, trackHeight - thumbHeight);
    const maxScroll = Math.max(0, metrics.scrollHeight - metrics.clientHeight);
    const thumbTop = Math.round(travel * metrics.scrollTop / maxScroll);
    const onThumbMouseDown = (event: ReactMouseEvent<HTMLButtonElement>) =>
    {
        if(disabled) return;

        event.preventDefault();
        setThumbState('pressed');
        const startY = event.clientY;
        const startScrollTop = targetRef.current.scrollTop;
        const onMouseMove = (moveEvent: MouseEvent) =>
        {
            if(!travel) return;

            targetRef.current.scrollTop = startScrollTop + ((moveEvent.clientY - startY) * maxScroll / travel);
        };
        const onMouseUp = () =>
        {
            setThumbState('hovering');
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    };

    return (
        <div className="inventory-scrollbar">
            <InventoryScrollbarButton className="inventory-scroll-up" skin="scroll-up" disabled={ false } onClick={ () => targetRef.current.scrollTop -= INVENTORY_GRID_ROW_PITCH } />
            <button className="inventory-scroll-track" type="button" onClick={ event =>
            {
                const bounds = event.currentTarget.getBoundingClientRect();
                const clicked = event.clientY - bounds.top;

                targetRef.current.scrollTop += (clicked < thumbTop) ? -metrics.clientHeight : metrics.clientHeight;
            } }><HabboSkinView skin="scroll-track" /></button>
            <button className="inventory-scroll-thumb" type="button" style={ { top: 16 + thumbTop, height: thumbHeight } } onMouseEnter={ () => setThumbState('hovering') } onMouseLeave={ () => setThumbState('default') } onMouseDown={ onThumbMouseDown }><HabboSkinView skin="scroll-thumb" state={ thumbState } /></button>
            <InventoryScrollbarButton className="inventory-scroll-down" skin="scroll-down" disabled={ false } onClick={ () => targetRef.current.scrollTop += INVENTORY_GRID_ROW_PITCH } />
        </div>
    );
}

interface InventoryPageButtonProps
{
    page: number;
    active: boolean;
    onClick: () => void;
}

const InventoryPageButton: FC<InventoryPageButtonProps> = props =>
{
    const { page, active, onClick } = props;
    const [ hovering, setHovering ] = useState(false);
    const highlighted = active || hovering;

    return <button type="button" className={ active ? 'active' : '' } onMouseEnter={ () => setHovering(true) } onMouseLeave={ () => setHovering(false) } onClick={ onClick }><TruffleTextView text={ page } format="il_small" color={ highlighted ? 0xFE2C2B : 0x000000 } /></button>;
}

interface InventoryGridViewProps<T>
{
    items: readonly T[];
    renderItem: (item: T, index: number) => ReactNode;
    getKey: (item: T, index: number) => string | number;
    pageSize?: number;
    columns?: number;
    className?: string;
    showPaging?: boolean;
    resetKey?: string | number;
}

interface InventoryGridPageViewProps<T>
{
    items: readonly T[];
    renderItem: (item: T, index: number) => ReactNode;
    getKey: (item: T, index: number) => string | number;
    itemOffset: number;
    columns: number;
    className: string;
    paged: boolean;
}

const InventoryGridPageViewComponent = <T,>(props: InventoryGridPageViewProps<T>) =>
{
    const { items, renderItem, getKey, itemOffset, columns, className, paged } = props;
    const [ viewport, setViewport ] = useState({ height: 0, scrollTop: 0 });
    const scrollRef = useRef<HTMLDivElement>();
    const totalRows = Math.ceil(items.length / columns);
    const contentHeight = totalRows ? ((totalRows * INVENTORY_GRID_CELL_SIZE) + ((totalRows - 1) * INVENTORY_GRID_GAP)) : 0;
    const hasOverflow = !!viewport.height && (contentHeight > viewport.height);
    const startRow = Math.max(0, Math.floor(viewport.scrollTop / INVENTORY_GRID_ROW_PITCH) - 2);
    const visibleRowCount = Math.ceil(viewport.height / INVENTORY_GRID_ROW_PITCH) + 4;
    const endRow = Math.min(totalRows, startRow + visibleRowCount);
    const startItemIndex = startRow * columns;
    const visibleItems = items.slice(startItemIndex, endRow * columns);

    useLayoutEffect(() =>
    {
        const target = scrollRef.current;

        if(!target) return;

        const update = () => setViewport(current =>
        {
            const height = target.clientHeight;
            const scrollTop = target.scrollTop;

            return current.height === height && current.scrollTop === scrollTop ? current : { height, scrollTop };
        });
        const observer = new ResizeObserver(update);

        observer.observe(target);
        target.addEventListener('scroll', update);
        update();

        return () =>
        {
            observer.disconnect();
            target.removeEventListener('scroll', update);
        };
    }, [ totalRows ]);

    return (
        <div className={ `inventory-grid-wrap ${ paged ? 'inventory-grid-paged' : '' } ${ hasOverflow ? 'inventory-grid-has-overflow' : '' } ${ className }` }>
            <div ref={ scrollRef } className="inventory-grid-scroll">
                <div className="inventory-grid-spacer" style={ { height: contentHeight } }>
                    <div className="inventory-item-grid" style={ { gridTemplateColumns: `repeat(${ columns }, ${ INVENTORY_GRID_CELL_SIZE }px)`, top: startRow * INVENTORY_GRID_ROW_PITCH } }>
                        { visibleItems.map((item, index) =>
                        {
                            const absoluteIndex = itemOffset + startItemIndex + index;

                            return <Fragment key={ getKey(item, absoluteIndex) }>{ renderItem(item, absoluteIndex) }</Fragment>;
                        }) }
                    </div>
                </div>
            </div>
            <InventoryScrollbarView targetRef={ scrollRef } contentLength={ items.length } />
        </div>
    );
}

const InventoryGridPageView = memo(InventoryGridPageViewComponent) as typeof InventoryGridPageViewComponent;

const InventoryGridViewComponent = <T,>(props: InventoryGridViewProps<T>) =>
{
    const { items, renderItem, getKey, pageSize = 200, columns = 6, className = '', showPaging = true, resetKey = '' } = props;
    const [ page, setPage ] = useState(0);
    const cacheKey = String(resetKey);
    const [ visited, setVisited ] = useState({ key: cacheKey, pages: [ 0 ] });
    const pages = showPaging ? Math.max(1, Math.ceil(items.length / pageSize)) : 1;
    const cacheMatches = visited.key === cacheKey;
    const activePage = cacheMatches ? Math.min(page, pages - 1) : 0;
    const visitedPages = cacheMatches ? visited.pages.filter(value => value < pages) : [ 0 ];
    const pageItems = useMemo(() => Array.from({ length: pages }, (_, pageIndex) =>
    {
        const itemOffset = showPaging ? pageIndex * pageSize : 0;

        return showPaging ? items.slice(itemOffset, itemOffset + pageSize) : items;
    }), [ items, pageSize, pages, showPaging ]);

    useEffect(() =>
    {
        if(cacheMatches) return;

        setPage(0);
        setVisited({ key: cacheKey, pages: [ 0 ] });
    }, [ cacheKey, cacheMatches ]);

    useEffect(() =>
    {
        if(page < pages) return;

        setPage(pages - 1);
    }, [ page, pages ]);

    const activatePage = (nextPage: number) =>
    {
        setPage(nextPage);
        setVisited(current =>
        {
            const currentPages = current.key === cacheKey ? current.pages : [ 0 ];

            return currentPages.includes(nextPage)
                ? { key: cacheKey, pages: currentPages }
                : { key: cacheKey, pages: [ ...currentPages, nextPage ] };
        });
    };

    return (
        <div className="inventory-grid-cache">
            { visitedPages.map(pageIndex =>
            {
                const itemOffset = showPaging ? pageIndex * pageSize : 0;

                return <div className={ `inventory-grid-page-cache ${ pageIndex === activePage ? '' : 'is-hidden' }` } aria-hidden={ pageIndex !== activePage } key={ `${ cacheKey }:${ pageIndex }` }><InventoryGridPageView items={ pageItems[pageIndex] } renderItem={ renderItem } getKey={ getKey } itemOffset={ itemOffset } columns={ columns } className={ className } paged={ showPaging } /></div>;
            }) }
            { showPaging && (pages > 1) &&
                <div className="inventory-grid-footer">
                    <div className="inventory-pages">
                        { Array.from({ length: pages }, (_, index) => <InventoryPageButton page={ index } active={ index === activePage } key={ index } onClick={ () => activatePage(index) } />) }
                    </div>
                </div> }
        </div>
    );
}

export const InventoryGridView = memo(InventoryGridViewComponent) as typeof InventoryGridViewComponent;

interface InventoryButtonViewProps
{
    children: string;
    disabled?: boolean;
    onClick?: () => void;
    className?: string;
}

export const InventoryButtonView: FC<InventoryButtonViewProps> = props =>
{
    const { children, disabled = false, onClick = null, className = '' } = props;
    const [ state, setState ] = useState<'default' | 'hovering' | 'pressed'>('default');

    return (
        <button type="button" disabled={ disabled } className={ `inventory-shiny-button ${ className }` } onMouseEnter={ () => setState('hovering') } onMouseLeave={ () => setState('default') } onMouseDown={ () => setState('pressed') } onMouseUp={ () => setState('hovering') } onClick={ onClick }>
            <HabboSkinView skin="button-shiny" state={ disabled ? 'disabled' : state } />
            <TruffleTextView text={ children } format="button_shiny_regular" />
        </button>
    );
}
