import { FC, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { ChatfontsizeTemplateView } from './layouts/ChatfontsizeTemplateView';
import { ChatstyleTemplateView } from './layouts/ChatstyleTemplateView';
import { StyleselectorMenuNewView } from './layouts/StyleselectorMenuNewView';

interface ChatInputStyleSelectorViewProps
{
    visible: boolean;
    chatStyleId: number;
    chatStyleIds: number[];
    chatFontSizeMode: number;
    selectChatStyleId: (styleId: number) => void;
    selectChatFontSizeMode: (fontSizeMode: number) => void;
}

const FONT_SIZE_LABELS = [ 'S', 'M', 'L', 'XL', 'XXL' ];
const HOVER_COLOR = 4291875024;
const AUTHORED_GRID_WIDTH = 55;
const AUTHORED_FONT_SIZE_LIST_WIDTH = 85;
const AUTHORED_MENU_WIDTH = 67;
const CHAT_STYLE_ASSET_IDS: Partial<Record<number, string>> = {
    0: 'normal',
    1: 'generic',
    2: 'bot',
    3: 'normal_red',
    4: 'normal_blue',
    5: 'normal_yellow',
    6: 'normal_green',
    7: 'normal_grey',
    8: 'fortune_teller',
    9: 'zombie_hand',
    10: 'skeleton',
    11: 'normal_sky_blue',
    12: 'normal_pink',
    13: 'normal_purple',
    14: 'normal_dark_yellow',
    15: 'normal_dark_turquoise',
    16: 'hearts',
    17: 'gothicrose',
    19: 'piglet',
    20: 'sausagedog',
    21: 'firingmylazer',
    22: 'dragon',
    23: 'staff',
    24: 'bats',
    25: 'console',
    26: 'steampunk_pipe',
    27: 'storm',
    28: 'parrot',
    29: 'pirate',
    30: 'bot_guide',
    31: 'bot_rentable',
    32: 'skelestock',
    33: 'bot_frank_large',
    34: 'notification',
    35: 'goat',
    36: 'santa',
    37: 'ambassador',
    38: 'radio',
    120: 'snowstorm_red',
    121: 'snowstorm_blue',
    130: 'wired_team_red',
    131: 'wired_team_blue',
    132: 'wired_team_yellow',
    133: 'wired_team_green'
};

export const ChatInputStyleSelectorView: FC<ChatInputStyleSelectorViewProps> = props =>
{
    const { visible, chatStyleId, chatStyleIds = [], chatFontSizeMode, selectChatStyleId, selectChatFontSizeMode } = props;
    const fontSizeListRef = useRef<HTMLDivElement>();
    const [ fontSizeListWidth, setFontSizeListWidth ] = useState(AUTHORED_FONT_SIZE_LIST_WIDTH);
    const styles = useMemo(() => chatStyleIds.filter(styleId => !!CHAT_STYLE_ASSET_IDS[styleId]).reverse(), [ chatStyleIds ]);
    const columnCount = Math.max(4, Math.min(6, Math.floor(styles.length / 6) + 1));
    const rowCount = Math.max(1, Math.ceil(styles.length / columnCount));
    const gridWidth = ((columnCount - 1) * 56) + 55;
    const gridHeight = ((rowCount - 1) * 35) + 34;
    // Only the grid carries the 0xC00000 resize-reflection flags. The font
    // list grows to its item contents but is right-anchored inside that width.
    const menuWidth = AUTHORED_MENU_WIDTH + (gridWidth - AUTHORED_GRID_WIDTH);
    const menuHeight = gridHeight + 37;
    const controller = {
        rootSize: { width: menuWidth, height: menuHeight },
        textStyles: { font_size_title: 'preset:u_bold' },
        geometryOverrides: {
            itemgrid: { width: gridWidth, height: gridHeight },
            divider: { y: gridHeight + 15, width: gridWidth },
            font_size_title: { y: gridHeight + 16 },
            font_size_list: { x: -49 + (gridWidth - AUTHORED_GRID_WIDTH), y: gridHeight + 15, width: fontSizeListWidth }
        }
    };

    useLayoutEffect(() =>
    {
        const list = fontSizeListRef.current;

        if(!visible || !list) return;

        const update = () => setFontSizeListWidth(Math.max(AUTHORED_FONT_SIZE_LIST_WIDTH, Math.ceil(list.scrollWidth)));
        const observer = new ResizeObserver(update);

        observer.observe(list);
        Array.from(list.children).forEach(child => observer.observe(child));
        update();

        return () => observer.disconnect();
    }, [ visible ]);

    if(!visible) return null;

    return <div className="xml-chat-style-menu" style={ { width: menuWidth, height: menuHeight } }>
        <HabboLayoutRuntimeProvider controller={ controller }>
            <StyleselectorMenuNewView
                slots={ {
                    itemgrid: <div className="xml-chat-style-grid" style={ { gridTemplateColumns: `repeat(${ columnCount }, 55px)` } }>
                        { styles.map(styleId => <ChatStyleOption key={ styleId } styleId={ styleId } selected={ styleId === chatStyleId } onSelect={ selectChatStyleId } />) }
                    </div>,
                    font_size_list: <div ref={ fontSizeListRef } className="xml-chat-font-size-list">
                        { FONT_SIZE_LABELS.map((label, fontSizeMode) => <ChatFontSizeOption
                            key={ label }
                            label={ label }
                            fontSizeMode={ fontSizeMode }
                            selected={ fontSizeMode === chatFontSizeMode }
                            onSelect={ selectChatFontSizeMode } />) }
                    </div>
                } } />
        </HabboLayoutRuntimeProvider>
    </div>;
};

const ChatStyleOption: FC<{ styleId: number; selected: boolean; onSelect: (styleId: number) => void }> = ({ styleId, selected, onSelect }) =>
{
    const assetId = CHAT_STYLE_ASSET_IDS[styleId];
    const controller = {
        colors: { background_color: 4294967295 },
        hoverColors: { background_color: HOVER_COLOR }
    };

    return <HabboLayoutRuntimeProvider controller={ controller }>
        <ChatstyleTemplateView
            className="xml-chat-style-option"
            visibility={ { background_color: selected } }
            slots={ { bubble_preview: assetId
                ? <HabboBitmapView assetName={ `style_${ assetId }_selector_preview` } stretchedX={ false } stretchedY={ false } pivotPoint="center" />
                : null } }
            onAction={ name => name === 'chatstyle_region' && onSelect(styleId) } />
    </HabboLayoutRuntimeProvider>;
};

const ChatFontSizeOption: FC<{ label: string; fontSizeMode: number; selected: boolean; onSelect: (fontSizeMode: number) => void }> = ({ label, fontSizeMode, selected, onSelect }) =>
{
    const controller = {
        colors: { background_color: 4294967295 },
        hoverColors: { background_color: HOVER_COLOR },
        textColors: { label: selected ? 3355443 : 10066329 },
        textStyles: { label: 'preset:u_bold' }
    };

    return <HabboLayoutRuntimeProvider controller={ controller }>
        <ChatfontsizeTemplateView
            className="xml-chat-font-size-option"
            captions={ { label } }
            visibility={ { background_color: selected } }
            onAction={ name => name === 'chatfontsize_region' && onSelect(fontSizeMode) } />
    </HabboLayoutRuntimeProvider>;
};
