import { AchievementsEvent, CatalogPagesListEvent, GetCatalogIndexComposer, GetUnreadForumsCountMessageComposer, MiniMailUnreadCountEvent, PerkAllowancesMessageEvent, PerkEnum, SecurityLevel, UnreadForumsCountMessageEvent, UnseenItemsEvent } from '@nitrots/nitro-renderer';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CatalogType, CreateLinkEvent, DispatchUiEvent, GetConfiguration, GetSessionDataManager, GetUserProfile, SendMessageComposer, VisitDesktop } from '../../../api';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../common/habbo';
import { GuideToolEvent } from '../../../events';
import { useAchievements, useCatalog, useInventoryUnseenTracker, useMessageEvent, useSessionInfo } from '../../../hooks';
import { BottomBackgroundBorderView } from '../layouts/BottomBackgroundBorderView';
import { BottomBarLeftView, BottomBarLeftViewSlot } from '../layouts/BottomBarLeftView';
import { MeMenuNewViewView, MeMenuNewViewViewSlot } from '../layouts/MeMenuNewViewView';
import { NewItemsCounterView } from '../layouts/NewItemsCounterView';
import { NewItemsLabelView } from '../layouts/NewItemsLabelView';
import { ProgMenuViewView, ProgMenuViewViewSlot } from '../layouts/ProgMenuViewView';
import { ToolbarMeMenuAvatarView } from './ToolbarMeMenuAvatarView';

interface ToolbarBottomBarViewProps
{
    isInRoom: boolean;
    onAreaWidthChange: (width: number) => void;
}

type ToolbarIconName = 'RECEPTION' | 'HOME' | 'NAVIGATOR' | 'PROGRESSION' | 'GAMES' | 'STORIES' | 'CATALOGUE' | 'BUILDER' | 'INVENTORY' | 'MEMENU' | 'WIRED_MENU' | 'CAMERA';
type ToolbarVisibility = Partial<Record<BottomBarLeftViewSlot, boolean>>;

const TOOLBAR_ICONS: ToolbarIconName[] = [ 'RECEPTION', 'HOME', 'NAVIGATOR', 'PROGRESSION', 'GAMES', 'STORIES', 'CATALOGUE', 'BUILDER', 'INVENTORY', 'MEMENU', 'WIRED_MENU', 'CAMERA' ];
const SUBMENU_HOVER_COLOR = 0x21CFF4;
const lerp = (from: number, to: number, amount: number) => from + ((to - from) * amount);

const CounterView: FC<{ count: number; visible: boolean; className?: string }> = ({ count, visible, className = '' }) =>
    <NewItemsCounterView className={ `toolbar-unseen-counter ${ visible ? '' : 'is-hidden' } ${ className }` } captions={ { count: count < 0 ? ' ' : String(count) } } />;

const submenuHoverTextColors = (names: string[]) => names.reduce((result, name) => ({ ...result, [name]: SUBMENU_HOVER_COLOR }), {} as Record<string, number>);

export const ToolbarBottomBarView: FC<ToolbarBottomBarViewProps> = ({ isInRoom, onAreaWidthChange }) =>
{
    const [ collapsed, setCollapsed ] = useState(false);
    const [ openMenu, setOpenMenu ] = useState<'me' | 'progression' | null>(null);
    const [ guideAllowed, setGuideAllowed ] = useState(false);
    const [ cameraAllowed, setCameraAllowed ] = useState(false);
    const [ achievementsReady, setAchievementsReady ] = useState(false);
    const [ inventoryReady, setInventoryReady ] = useState(false);
    const [ forumReady, setForumReady ] = useState(false);
    const [ miniMailReady, setMiniMailReady ] = useState(false);
    const [ catalogReady, setCatalogReady ] = useState(false);
    const [ forumCount, setForumCount ] = useState(0);
    const [ miniMailCount, setMiniMailCount ] = useState(0);
    const [ catalogHasNewAdditions, setCatalogHasNewAdditions ] = useState(false);
    const [ viewportWidth, setViewportWidth ] = useState(window.innerWidth);
    const [ animation, setAnimation ] = useState<{
        visibility: ToolbarVisibility;
        geometryOverrides: Partial<Record<string, { x: number }>>;
        blends: Partial<Record<string, number>>;
        rootWidth: number;
        areaWidth: number;
    } | null>(null);
    const animationFrameRef = useRef<number>();
    const animatingRef = useRef(false);
    const { userFigure = null } = useSessionInfo();
    const { getTotalUnseen = 0 } = useAchievements();
    const { currentType: catalogType, isVisible: catalogVisible, setCatalogType, setIsVisible: setCatalogVisible } = useCatalog();
    const { getFullCount = 0 } = useInventoryUnseenTracker();

    const gamesEnabled = GetConfiguration<boolean>('games_icon_enabled', false);
    const storiesEnabled = GetConfiguration<boolean>('toolbar.stories.enabled', false);
    const buildersEnabled = GetConfiguration<boolean>('builders.club.enabled', false);
    const newAdditionsEnabled = GetConfiguration<boolean>('toolbar.new_additions.notification.enabled', false);
    const cameraInBottomBar = GetConfiguration<string>('camera.launch.ui.position', '') === 'bottom-icons';
    const questsVisible = !GetConfiguration<boolean>('toolbar.hide.quests', false);
    const dailyTasksVisible = GetConfiguration<boolean>('dailytasks.enabled', false);
    const guidesEnabled = GetConfiguration<boolean>('guides.enabled', false);
    // The two active-client keys are both required by MeMenuNewController.
    const collectiblesVisible = GetConfiguration<boolean>('classic.collectibles.hub.enabled', false) && GetConfiguration<boolean>('collectibles.hub.enabled', false);

    useMessageEvent<AchievementsEvent>(AchievementsEvent, () => setAchievementsReady(true));
    useMessageEvent<UnseenItemsEvent>(UnseenItemsEvent, () => setInventoryReady(true));
    useMessageEvent<MiniMailUnreadCountEvent>(MiniMailUnreadCountEvent, event =>
    {
        setMiniMailCount(event.getParser().count);
        setMiniMailReady(true);
    });
    useMessageEvent<UnreadForumsCountMessageEvent>(UnreadForumsCountMessageEvent, event =>
    {
        setForumCount(event.getParser().count);
        setForumReady(true);
    });
    useMessageEvent<CatalogPagesListEvent>(CatalogPagesListEvent, event =>
    {
        const parser = event.getParser();

        if(parser.catalogType !== CatalogType.NORMAL) return;

        setCatalogHasNewAdditions(parser.newAdditionsAvailable);
        setCatalogReady(true);
    });
    useMessageEvent<PerkAllowancesMessageEvent>(PerkAllowancesMessageEvent, event =>
    {
        const parser = event.getParser();

        setGuideAllowed(parser.isAllowed(PerkEnum.USE_GUIDE_TOOL));
        setCameraAllowed(parser.isAllowed(PerkEnum.CAMERA));
    });

    useEffect(() =>
    {
        SendMessageComposer(new GetUnreadForumsCountMessageComposer());
        SendMessageComposer(new GetCatalogIndexComposer(CatalogType.NORMAL));
    }, []);

    useEffect(() => () =>
    {
        if(animationFrameRef.current !== undefined) cancelAnimationFrame(animationFrameRef.current);
    }, []);

    useEffect(() =>
    {
        const onResize = () => setViewportWidth(window.innerWidth);

        window.addEventListener('resize', onResize);

        return () => window.removeEventListener('resize', onResize);
    }, []);

    const visibilityFor = useCallback((isCollapsed: boolean): ToolbarVisibility =>
    {
        const cameraVisible = isInRoom && cameraInBottomBar && cameraAllowed;
        const visibility: ToolbarVisibility = {
            arrow_container_left: !isCollapsed,
            arrow_container_right: isCollapsed,
            RECEPTION: false,
            HOME: false,
            NAVIGATOR: false,
            PROGRESSION: false,
            GAMES: false,
            STORIES: false,
            CATALOGUE: false,
            BUILDER: false,
            INVENTORY: false,
            MEMENU: false,
            WIRED_MENU: false,
            CAMERA: false,
            line: true
        };

        if(isCollapsed)
        {
            visibility.CATALOGUE = true;
            visibility.BUILDER = true;
            visibility.INVENTORY = true;
            visibility.MEMENU = true;
            visibility.CAMERA = cameraVisible;

            return visibility;
        }

        if(isInRoom)
        {
            visibility.RECEPTION = true;
            visibility.NAVIGATOR = true;
            visibility.PROGRESSION = true;
            visibility.GAMES = gamesEnabled;
            visibility.CATALOGUE = true;
            visibility.BUILDER = buildersEnabled;
            visibility.INVENTORY = true;
            visibility.MEMENU = true;
            visibility.CAMERA = cameraVisible;
        }
        else
        {
            visibility.HOME = true;
            visibility.NAVIGATOR = true;
            visibility.GAMES = gamesEnabled;
            visibility.STORIES = storiesEnabled;
            visibility.CATALOGUE = true;
            visibility.BUILDER = buildersEnabled;
            visibility.MEMENU = true;
        }

        return visibility;
    }, [ buildersEnabled, cameraAllowed, cameraInBottomBar, gamesEnabled, isInRoom, storiesEnabled ]);

    const stateFor = useCallback((isCollapsed: boolean) =>
    {
        const visibility = visibilityFor(isCollapsed);
        const positions: Record<string, number> = {};
        let cursor = 0;

        for(const name of [ ...TOOLBAR_ICONS, 'line' ])
        {
            positions[name] = cursor;
            if(visibility[name] !== false) cursor += (name === 'line' ? 1 : 45) + 8;
        }

        const toggleCount = 2 + TOOLBAR_ICONS.filter(name => visibility[name]).length;

        return {
            visibility,
            positions,
            rootWidth: (45 * toggleCount) + 160,
            areaWidth: isCollapsed ? 185 : 19 + positions.line
        };
    }, [ visibilityFor ]);

    const steadyState = useMemo(() => stateFor(collapsed), [ collapsed, stateFor ]);
    const currentAreaWidth = animation?.areaWidth ?? steadyState.areaWidth;

    useEffect(() => onAreaWidthChange(currentAreaWidth), [ currentAreaWidth, onAreaWidthChange ]);

    const toggleCollapsed = useCallback(() =>
    {
        if(animatingRef.current) return;

        animatingRef.current = true;
        const source = stateFor(collapsed);
        const targetCollapsed = !collapsed;
        const target = stateFor(targetCollapsed);
        const startedAt = performance.now();

        const frame = (now: number) =>
        {
            const elapsed = Math.min(1, (now - startedAt) / 140);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const visibility: ToolbarVisibility = {};
            const geometryOverrides: Partial<Record<string, { x: number }>> = {};
            const blends: Partial<Record<string, number>> = {};

            for(const name of [ 'arrow_container_left', 'arrow_container_right', ...TOOLBAR_ICONS, 'line' ])
            {
                const sourceVisible = source.visibility[name] !== false;
                const targetVisible = target.visibility[name] !== false;

                visibility[name] = sourceVisible || targetVisible;
                if(source.positions[name] !== undefined) geometryOverrides[name] = { x: Math.round(lerp(source.positions[name], target.positions[name], eased)) };
                blends[name] = sourceVisible && targetVisible ? 1 : sourceVisible ? 1 - eased : eased;
            }

            setAnimation({
                visibility,
                geometryOverrides,
                blends,
                rootWidth: Math.round(lerp(source.rootWidth, target.rootWidth, eased)),
                areaWidth: Math.round(lerp(source.areaWidth, target.areaWidth, eased))
            });

            if(elapsed < 1)
            {
                animationFrameRef.current = requestAnimationFrame(frame);
                return;
            }

            setCollapsed(targetCollapsed);
            setAnimation(null);
            animatingRef.current = false;
            animationFrameRef.current = undefined;
        };

        animationFrameRef.current = requestAnimationFrame(frame);
    }, [ collapsed, stateFor ]);

    const meCounterReady = miniMailReady || forumReady;
    const meCounter = miniMailCount + forumCount;
    const progressionCounter = getTotalUnseen;
    const inventoryCounter = getFullCount;
    const avatarGender = GetSessionDataManager().gender;
    const counterSlots = useMemo(() => ({
        CATALOGUE: <NewItemsLabelView className={ `toolbar-new-items-label ${ catalogReady && newAdditionsEnabled && catalogHasNewAdditions ? '' : 'is-hidden' }` } captions={ { new_textfield: '${toolbar.new_additions.notification}' } } />,
        INVENTORY: inventoryReady ? <CounterView count={ inventoryCounter } visible={ inventoryCounter !== 0 } /> : null,
        PROGRESSION: achievementsReady ? <CounterView count={ progressionCounter } visible={ progressionCounter !== 0 } /> : null,
        MEMENU: meCounterReady ? <CounterView count={ meCounter } visible={ meCounter !== 0 } /> : null
    }), [ achievementsReady, catalogHasNewAdditions, catalogReady, inventoryCounter, inventoryReady, meCounter, meCounterReady, newAdditionsEnabled, progressionCounter ]);

    const closeAnd = (action: () => void) =>
    {
        setOpenMenu(null);
        action();
    };

    const toggleCatalog = (requestedType: string) =>
    {
        const allowedType = requestedType === CatalogType.BUILDER && (buildersEnabled || GetSessionDataManager().hasSecurity(SecurityLevel.MODERATOR)) ? CatalogType.BUILDER : CatalogType.NORMAL;

        if(catalogVisible && catalogType === allowedType)
        {
            setCatalogVisible(false);
            return;
        }

        setCatalogType(allowedType);
        setCatalogVisible(true);
    };

    const onToolbarAction = (name: string) =>
    {
        switch(name)
        {
            case 'collapse_left':
            case 'collapse_right': toggleCollapsed(); return;
            case 'RECEPTION': closeAnd(VisitDesktop); return;
            case 'HOME': closeAnd(() => CreateLinkEvent('navigator/goto/home')); return;
            case 'NAVIGATOR': closeAnd(() => CreateLinkEvent('navigator/toggle')); return;
            case 'PROGRESSION': setOpenMenu(current => current === 'progression' ? null : 'progression'); return;
            case 'GAMES': closeAnd(() => CreateLinkEvent('games/toggle')); return;
            case 'STORIES': closeAnd(() => CreateLinkEvent('stories/toggle')); return;
            case 'CATALOGUE': closeAnd(() => toggleCatalog(CatalogType.NORMAL)); return;
            case 'BUILDER': closeAnd(() => toggleCatalog(CatalogType.BUILDER)); return;
            case 'INVENTORY': closeAnd(() => CreateLinkEvent('inventory/toggle')); return;
            case 'MEMENU': setOpenMenu(current => current === 'me' ? null : 'me'); return;
            case 'CAMERA': closeAnd(() => CreateLinkEvent('camera/toggle')); return;
        }
    };

    const meVisibility: Partial<Record<MeMenuNewViewViewSlot, boolean>> = {
        guide: guidesEnabled && guideAllowed,
        talents: false,
        minimail: false,
        profile: true,
        rooms: true,
        clothes: true,
        forums: true,
        collectibles: collectiblesVisible,
        spacer: false
    };
    const progressionVisibility: Partial<Record<ProgMenuViewViewSlot, boolean>> = {
        dailytasks: dailyTasksVisible,
        quests: questsVisible,
        achievements: true,
        leaderboards: true,
        spacer: false
    };
    const submenuController = (names: string[], appendedSlots = {}) => ({ hoverTextColors: submenuHoverTextColors(names), appendedSlots });

    const onMeAction = (name: string) =>
    {
        switch(name)
        {
            case 'guide': closeAnd(() => DispatchUiEvent(new GuideToolEvent(GuideToolEvent.TOGGLE_GUIDE_TOOL))); return;
            case 'profile': closeAnd(() => GetUserProfile(GetSessionDataManager().userId)); return;
            case 'rooms': closeAnd(() => CreateLinkEvent('navigator/search/myworld_view')); return;
            case 'clothes': closeAnd(() => CreateLinkEvent('avatar-editor/show')); return;
            case 'forums': closeAnd(() => CreateLinkEvent('groupforum/list/my')); return;
            case 'collectibles': closeAnd(() => CreateLinkEvent('collectibles/open')); return;
        }
    };
    const onProgressionAction = (name: string) =>
    {
        switch(name)
        {
            case 'dailytasks': closeAnd(() => CreateLinkEvent('dailytasks/open')); return;
            case 'quests': closeAnd(() => CreateLinkEvent('quests/toggle')); return;
            case 'achievements': closeAnd(() => CreateLinkEvent('achievements/toggle')); return;
            case 'leaderboards': closeAnd(() => CreateLinkEvent('badge_leaderboard/0/-1/0')); return;
        }
    };

    const toolbarController = {
        rootSize: { width: animation?.rootWidth ?? steadyState.rootWidth, height: 46 },
        geometryOverrides: animation?.geometryOverrides,
        blends: animation?.blends,
        appendedSlots: counterSlots
    };
    const backgroundController = { rootSize: { width: viewportWidth + 20, height: 54 }};

    return <div className="xml-toolbar-bottom-left">
        <HabboLayoutRuntimeProvider controller={ backgroundController }>
            <BottomBackgroundBorderView className="xml-toolbar-background" />
        </HabboLayoutRuntimeProvider>
        <div className={ `xml-toolbar-submenu xml-toolbar-me-menu ${ openMenu === 'me' ? '' : 'is-hidden' }` }>
            <HabboLayoutRuntimeProvider controller={ submenuController([ 'guide', 'talents', 'minimail', 'profile', 'rooms', 'clothes', 'forums', 'collectibles' ], {
                forums: (forumReady && forumCount !== 0) ? <CounterView count={ forumCount } visible={ true } className="toolbar-submenu-counter" /> : null
            }) }>
                <MeMenuNewViewView visibility={ meVisibility } onAction={ onMeAction } />
            </HabboLayoutRuntimeProvider>
        </div>
        <div className={ `xml-toolbar-submenu xml-toolbar-progression-menu ${ openMenu === 'progression' ? '' : 'is-hidden' }` }>
            <HabboLayoutRuntimeProvider controller={ submenuController([ 'dailytasks', 'quests', 'achievements', 'leaderboards' ], {
                achievements: achievementsReady && progressionCounter !== 0 ? <CounterView count={ progressionCounter } visible={ true } className="toolbar-submenu-counter" /> : null
            }) }>
                <ProgMenuViewView captions={ { achievements: '${achievements.title}' } } visibility={ progressionVisibility } onAction={ onProgressionAction } />
            </HabboLayoutRuntimeProvider>
        </div>
        <HabboLayoutRuntimeProvider controller={ toolbarController }>
            <BottomBarLeftView
                className="xml-toolbar-main"
                visibility={ animation?.visibility ?? steadyState.visibility }
                slots={ {
                    icons_toolbar_collapse_left: <HabboBitmapView assetName="roomtools_minimizebutton" stretchedX={ false } stretchedY={ false } pivotPoint="center" />,
                    icons_toolbar_collapse_right: <HabboBitmapView assetName="roomtools_minimizebutton" stretchedX={ false } stretchedY={ false } pivotPoint="center" zoomX={ -1 } etchingColor={ 0x48000000 } />,
                    icon_me_menu: <ToolbarMeMenuAvatarView figure={ userFigure } gender={ avatarGender } />
                } }
                onAction={ onToolbarAction } />
        </HabboLayoutRuntimeProvider>
    </div>;
};
