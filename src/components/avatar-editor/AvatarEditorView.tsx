import { AvatarRenderEvent, FigureSetIdsMessageEvent, GetWardrobeMessageComposer, IAvatarFigureContainer, ILinkEventTracker, UserFigureComposer, UserWardrobePageEvent, WardrobeMessageEvent } from '@nitrots/nitro-renderer';
import { FC, ReactNode, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { AddEventLinkTracker, AvatarEditorUtilities, BodyModel, CreateLinkEvent, FigureData, generateRandomFigure, GetAvatarRenderManager, GetClubMemberLevel, GetConfiguration, GetSessionDataManager, HeadModel, IAvatarEditorCategoryModel, LegModel, MiscModel, RemoveLinkEventTracker, SendMessageComposer, TorsoModel } from '../../api';
import { DraggableWindow } from '../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../common/habbo';
import { useMessageEvent } from '../../hooks';
import { AvatarEditorContentView } from './layouts/AvatarEditorContentView';
import { MemenuClothesView } from './layouts/MemenuClothesView';
import { AvatarEditorAvatarImageView } from './views/AvatarEditorAvatarImageView';
import { AvatarEditorFigureSetView } from './views/figure-set/AvatarEditorFigureSetView';
import { AvatarEditorHotLooksView } from './views/AvatarEditorHotLooksView';
import { AvatarEditorNameChangeView } from './views/AvatarEditorNameChangeView';
import { AvatarEditorPaletteSetView } from './views/palette-set/AvatarEditorPaletteSetView';
import { AvatarEditorWardrobeView } from './views/AvatarEditorWardrobeView';

const DEFAULT_MALE_FIGURE = 'hr-100.hd-180-7.ch-215-66.lg-270-79.sh-305-62.ha-1002-70.wa-2007';
const DEFAULT_FEMALE_FIGURE = 'hr-515-33.hd-600-1.ch-635-70.lg-716-66-62.sh-735-68';
const MAIN_TAB_ID = '0.2.0.0';
const MAIN_TAB_CONTEXT = 'mainTabs';

interface EditorCategory
{
    key: string;
    model: IAvatarEditorCategoryModel;
}

const SUBCATEGORIES: Record<string, { action: string; category: string; asset: string }[]> = {
    generic: [
        { action: 'tab_boy', category: FigureData.MALE, asset: 'avatar_editor_tabs_gender_male' },
        { action: 'tab_girl', category: FigureData.FEMALE, asset: 'avatar_editor_tabs_gender_female' }
    ],
    head: [
        { action: 'tab_hair', category: FigureData.HAIR, asset: 'avatar_editor_tabs_head_hair' },
        { action: 'tab_hat', category: FigureData.HAT, asset: 'avatar_editor_tabs_head_hats' },
        { action: 'tab_accessories', category: FigureData.HEAD_ACCESSORIES, asset: 'avatar_editor_tabs_head_accessories' },
        { action: 'tab_eyewear', category: FigureData.EYE_ACCESSORIES, asset: 'avatar_editor_tabs_head_eyewear' },
        { action: 'tab_masks', category: FigureData.FACE_ACCESSORIES, asset: 'avatar_editor_tabs_head_face_accessories' }
    ],
    torso: [
        { action: 'tab_shirt', category: FigureData.SHIRT, asset: 'avatar_editor_tabs_top_shirt' },
        { action: 'tab_prints', category: FigureData.CHEST_PRINTS, asset: 'avatar_editor_tabs_top_prints' },
        { action: 'tab_jacket', category: FigureData.JACKET, asset: 'avatar_editor_tabs_top_jacket' },
        { action: 'tab_accessories', category: FigureData.CHEST_ACCESSORIES, asset: 'avatar_editor_tabs_top_accessories' }
    ],
    legs: [
        { action: 'tab_pants', category: FigureData.TROUSERS, asset: 'avatar_editor_tabs_bottom_trousers' },
        { action: 'tab_shoes', category: FigureData.SHOES, asset: 'avatar_editor_tabs_bottom_shoes' },
        { action: 'tab_belts', category: FigureData.TROUSER_ACCESSORIES, asset: 'avatar_editor_tabs_bottom_accessories' }
    ],
    misc: [
        { action: 'tab_pets', category: FigureData.PETS, asset: 'avatar_editor_tabs_icon_misc_pets' },
        { action: 'tab_misc', category: FigureData.MISC, asset: 'avatar_editor_tabs_icon_misc_misc' }
    ]
};

const CategoryTabBitmap: FC<{ asset: string; selected: boolean }> = ({ asset, selected }) =>
    <HabboBitmapView className="avatar-editor-category-icon" assetName={ selected ? asset : `${ asset }_off` } stretchedX={ false } stretchedY={ false } pivotPoint="center" />;

export const AvatarEditorView: FC<{}> = () =>
{
    const [ isVisible, setIsVisible ] = useState(false);
    const [ figureData, setFigureData ] = useState<FigureData>(null);
    const [ figures, setFigures ] = useState<Map<string, FigureData>>(null);
    const [ categories, setCategories ] = useState<EditorCategory[]>([]);
    const [ activeCategoryKey, setActiveCategoryKey ] = useState('generic');
    const [ activeSubcategory, setActiveSubcategory ] = useState(FigureData.FACE);
    const [ maxPaletteCount, setMaxPaletteCount ] = useState(1);
    const [ figureSetIds, setFigureSetIds ] = useState<number[]>([]);
    const [ boundFurnitureNames, setBoundFurnitureNames ] = useState<string[]>([]);
    const [ savedFigures, setSavedFigures ] = useState<[ IAvatarFigureContainer, string ][]>([]);
    const [ isWardrobeVisible, setIsWardrobeVisible ] = useState(false);
    const [ isNameChangeVisible, setIsNameChangeVisible ] = useState(false);
    const [ avatarRenderReady, setAvatarRenderReady ] = useState(() => GetAvatarRenderManager().isReady);
    const [ hotLooks, setHotLooks ] = useState<Record<string, string[]>>({ [FigureData.MALE]: [], [FigureData.FEMALE]: [] });
    const [ , refresh ] = useReducer(value => value + 1, 0);
    const categoriesRef = useRef<EditorCategory[]>([]);
    const figureDataRef = useRef<FigureData>(null);

    const maxWardrobeSlots = useMemo(() => GetConfiguration<number>('avatareditor.wardrobe.slots', GetConfiguration<number>('avatar.wardrobe.max.slots', 10)), []);
    const wardrobeEnabled = maxWardrobeSlots > 0;
    const miscEnabled = GetConfiguration<boolean>('clothing.misc.tab.enabled', false);
    const isHotLooks = activeCategoryKey === 'hotlooks';
    const activeCategory = categories.find(category => category.key === activeCategoryKey);
    const categoryData = isHotLooks ? null : activeCategory?.model.getCategoryData(activeSubcategory);
    const contentWidth = isWardrobeVisible ? 672 : 490;
    const previewFigureString = figureData?.getFigureString();
    const previewDirection = figureData?.direction;

    categoriesRef.current = categories;
    figureDataRef.current = figureData;

    useMessageEvent<FigureSetIdsMessageEvent>(FigureSetIdsMessageEvent, event =>
    {
        const parser = event.getParser();

        setFigureSetIds(parser.figureSetIds);
        setBoundFurnitureNames(parser.boundsFurnitureNames);
    });

    useMessageEvent<UserWardrobePageEvent>(UserWardrobePageEvent, event =>
    {
        const nextFigures = Array.from({ length: maxWardrobeSlots }, () => [ null, null ] as [ IAvatarFigureContainer, string ]);

        for(const [ index, [ look, gender ] ] of event.getParser().looks.entries())
        {
            if((index < 1) || (index > maxWardrobeSlots)) continue;

            nextFigures[index - 1] = [ GetAvatarRenderManager().createFigureContainer(look), gender ];
        }

        setSavedFigures(nextFigures);
    });

    useMessageEvent<WardrobeMessageEvent>(WardrobeMessageEvent, event =>
    {
        const nextFigures = Array.from({ length: maxWardrobeSlots }, () => [ null, null ] as [ IAvatarFigureContainer, string ]);

        for(const outfit of event.getParser().outfits)
        {
            if((outfit.slotId < 1) || (outfit.slotId > maxWardrobeSlots)) continue;

            nextFigures[outfit.slotId - 1] = [ GetAvatarRenderManager().createFigureContainer(outfit.figureString), outfit.gender ];
        }

        setSavedFigures(nextFigures);
    });

    const loadAvatarInEditor = useCallback((figure: string, gender: string) =>
    {
        if(!figures) return;

        const normalizedGender = AvatarEditorUtilities.getGender(gender);
        const nextFigure = figures.get(normalizedGender);

        if(!nextFigure) return;

        const currentFigure = figureDataRef.current;
        const changed = !currentFigure || (currentFigure.gender !== normalizedGender) || (currentFigure.getFigureString() !== figure);

        if(changed)
        {
            nextFigure.loadAvatarData(figure, normalizedGender);

            // Habbo keeps the category models alive and resets their data. The
            // previous port recreated every model, briefly unmounting the grids
            // and restarting every thumbnail download on outfit import.
            AvatarEditorUtilities.CURRENT_FIGURE = nextFigure;
            categoriesRef.current.forEach(category => category.model.reset());
        }

        setFigureData(nextFigure);
        refresh();
    }, [ figures ]);

    const selectTopCategory = useCallback((key: string) =>
    {
        if(key === 'hotlooks')
        {
            setActiveCategoryKey(key);

            return;
        }

        const next = categories.find(category => category.key === key);

        if(!next) return;

        const firstCategory = key === 'generic' ? FigureData.FACE : SUBCATEGORIES[key]?.[0]?.category;

        setActiveCategoryKey(key);
        setActiveSubcategory(firstCategory);
        setMaxPaletteCount(next.model.getCategoryData(firstCategory)?.getCurrentPart()?.maxColorIndex || 1);
    }, [ categories ]);

    const selectSubcategory = useCallback((action: string) =>
    {
        const entry = SUBCATEGORIES[activeCategoryKey]?.find(item => item.action === action);

        if(!entry) return;

        if(activeCategoryKey === 'generic')
        {
            loadAvatarInEditor(figures.get(entry.category).getFigureString(), entry.category);
            setActiveSubcategory(FigureData.FACE);

            return;
        }

        setActiveSubcategory(entry.category);
        setMaxPaletteCount(activeCategory.model.getCategoryData(entry.category)?.getCurrentPart()?.maxColorIndex || 1);
    }, [ activeCategory, activeCategoryKey, figures, loadAvatarInEditor ]);

    const save = useCallback(() =>
    {
        if(categories.some(category => category.model.hasInvalidSelectedItems(figureSetIds)))
        {
            CreateLinkEvent(`catalog/open/${ GetConfiguration<string>('catalog.clothes.page', 'clothing') }`);

            return;
        }

        if(categories.some(category => category.model.hasClubSelectionsOverLevel(GetClubMemberLevel())))
        {
            CreateLinkEvent('catalog/open/habbo_club');

            return;
        }

        SendMessageComposer(new UserFigureComposer(figureData.gender, figureData.getFigureString()));
        setIsVisible(false);
    }, [ categories, figureData, figureSetIds ]);

    useEffect(() =>
    {
        const renderManager = GetAvatarRenderManager();
        const onReady = () => setAvatarRenderReady(true);

        if(renderManager.isReady) onReady();
        else renderManager.events.addEventListener(AvatarRenderEvent.AVATAR_RENDER_READY, onReady);

        return () => renderManager.events.removeEventListener(AvatarRenderEvent.AVATAR_RENDER_READY, onReady);
    }, []);

    useEffect(() =>
    {
        const tracker: ILinkEventTracker = {
            eventUrlPrefix: 'avatar-editor/',
            linkReceived: url =>
            {
                switch(url.split('/')[1])
                {
                    case 'show': setIsVisible(true); break;
                    case 'hide': setIsVisible(false); break;
                    case 'toggle': setIsVisible(value => !value); break;
                }
            }
        };

        AddEventLinkTracker(tracker);

        return () => RemoveLinkEventTracker(tracker);
    }, []);

    useEffect(() =>
    {
        const male = new FigureData();
        const female = new FigureData();

        male.loadAvatarData(DEFAULT_MALE_FIGURE, FigureData.MALE);
        female.loadAvatarData(DEFAULT_FEMALE_FIGURE, FigureData.FEMALE);
        setFigures(new Map([ [ FigureData.MALE, male ], [ FigureData.FEMALE, female ] ]));
        setSavedFigures(Array.from({ length: maxWardrobeSlots }, () => [ null, null ]));
    }, [ maxWardrobeSlots ]);

    useEffect(() =>
    {
        if(!isVisible || !figures) return;

        const session = GetSessionDataManager();

        loadAvatarInEditor(session.figure, session.gender);
        setIsWardrobeVisible(wardrobeEnabled);
        setIsNameChangeVisible(false);
    }, [ figures, isVisible, loadAvatarInEditor, wardrobeEnabled ]);

    useEffect(() =>
    {
        if(!figureData) return;

        AvatarEditorUtilities.CURRENT_FIGURE = figureData;
        figureData.notify = refresh;

        return () =>
        {
            figureData.notify = null;
            if(AvatarEditorUtilities.CURRENT_FIGURE === figureData) AvatarEditorUtilities.CURRENT_FIGURE = null;
        };
    }, [ figureData ]);

    useEffect(() =>
    {
        AvatarEditorUtilities.FIGURE_SET_IDS = figureSetIds;
        AvatarEditorUtilities.BOUND_FURNITURE_NAMES = boundFurnitureNames;

        if(!categoriesRef.current.length) return;

        categoriesRef.current.forEach(category => category.model.reset());
        refresh();
    }, [ boundFurnitureNames, figureSetIds ]);

    useEffect(() =>
    {
        if(!avatarRenderReady || !figureData || categoriesRef.current.length) return;

        const next: EditorCategory[] = [
            { key: 'generic', model: new BodyModel() },
            { key: 'head', model: new HeadModel() },
            { key: 'torso', model: new TorsoModel() },
            { key: 'legs', model: new LegModel() }
        ];

        if(miscEnabled) next.push({ key: 'misc', model: new MiscModel() });

        setCategories(next);
        setActiveCategoryKey(current => (current === 'hotlooks') || next.some(category => category.key === current) ? current : 'generic');
    }, [ avatarRenderReady, figureData, miscEnabled ]);

    useEffect(() =>
    {
        if(!categoryData) return;

        // The working Nitro editor initializes CategoryData when its view is
        // selected. This starts each part item's asset download/thumb render.
        categoryData.init();
        setMaxPaletteCount(categoryData.getCurrentPart()?.maxColorIndex || 1);
        refresh();
    }, [ categoryData ]);

    useEffect(() =>
    {
        if(!avatarRenderReady || !figures) return;

        const createLooks = (gender: string) =>
        {
            const sourceFigure = figures.get(gender);
            const looks: string[] = [];
            let attempts = 0;

            while((looks.length < 10) && (attempts < 100))
            {
                const look = generateRandomFigure(sourceFigure, gender, GetClubMemberLevel(), figureSetIds);

                if(look) looks.push(look);
                attempts++;
            }

            return looks;
        };

        setHotLooks({
            [FigureData.MALE]: createLooks(FigureData.MALE),
            [FigureData.FEMALE]: createLooks(FigureData.FEMALE)
        });
    }, [ avatarRenderReady, figures, figureSetIds ]);

    useEffect(() =>
    {
        if(!isWardrobeVisible) return;

        SendMessageComposer(new GetWardrobeMessageComposer());
    }, [ isWardrobeVisible ]);

    useEffect(() => () => categoriesRef.current.forEach(category => category.model.dispose()), []);

    if(!isVisible || !figureData || (!isHotLooks && (!activeCategory || !categoryData))) return null;

    const subcategorySlots: Record<string, ReactNode> = {};

    for(const item of SUBCATEGORIES[activeCategoryKey] || [])
    {
        const selected = activeCategoryKey === 'generic' ? item.category === figureData.gender : item.category === activeSubcategory;

        subcategorySlots[item.action] = <CategoryTabBitmap asset={ item.asset } selected={ selected } />;
    }

    const palette0 = categoryData?.getPalette(0) || [];
    const palette1 = categoryData?.getPalette(1) || [];
    const paletteCount = Math.min(maxPaletteCount, palette1.length ? 2 : (palette0.length ? 1 : 0));
    const contentVisibility = {
        generic_content: activeCategoryKey === 'generic',
        head_content: activeCategoryKey === 'head',
        torso_content: activeCategoryKey === 'torso',
        legs_content: activeCategoryKey === 'legs',
        misc_content: activeCategoryKey === 'misc',
        misc: miscEnabled,
        hotlooks: true,
        effects: false,
        nfts: false,
        hotlooks_content: isHotLooks,
        effects_content: false,
        nfts_content: false,
        effectParamsContainer: false,
        collectible_avatar_info: false,
        thumb_template: false,
        palette_template: false,
        palette0: paletteCount > 0,
        palette1: paletteCount > 1,
        content_title: !!categoryData && categoryData.parts.length === 0,
        content_notification: !!categoryData && categoryData.parts.length === 0,
        grid_container: !isHotLooks,
        wardrobeButtonContainer: wardrobeEnabled,
        sideContainer: isWardrobeVisible,
        avatar_name_change: !!GetSessionDataManager().canChangeName
    };

    const content = <HabboLayoutRuntimeProvider controller={ {
        rootSize: { width: contentWidth, height: 490 },
        interactive: { avatar_name_change: true },
        textColors: { save: 0x000000 },
        geometryOverrides: {
            sideContainer: { x: 487, width: isWardrobeVisible ? 182 : 0 },
            palette0: { width: paletteCount === 2 ? 160 : 330 },
            palette1: { x: 170, width: 160 }
        }
    } }>
        <AvatarEditorContentView
            className="avatar-editor-content"
            initialActiveTabs={ { [MAIN_TAB_ID]: activeCategoryKey } }
            visibility={ contentVisibility }
            captions={ { avatar_name: GetSessionDataManager().userName } }
            slots={ {
                ...subcategorySlots,
                avatarWidget: avatarRenderReady && previewFigureString && <AvatarEditorAvatarImageView className="avatar-editor-avatar-preview" figure={ previewFigureString } gender={ figureData.gender } direction={ previewDirection } width={ 125 } height={ 210 } scale={ 2 } offsetY={ -20 } showShadow shadowOffsetY={ -25 } />,
                thumbs: categoryData && <AvatarEditorFigureSetView model={ activeCategory.model } category={ categoryData } setMaxPaletteCount={ setMaxPaletteCount } />,
                palette0: categoryData && paletteCount > 0 && <AvatarEditorPaletteSetView model={ activeCategory.model } category={ categoryData } paletteSet={ palette0 } paletteIndex={ 0 } />,
                palette1: categoryData && paletteCount > 1 && <AvatarEditorPaletteSetView model={ activeCategory.model } category={ categoryData } paletteSet={ palette1 } paletteIndex={ 1 } />,
                WARDROBE_HOTLOOKS_ITEM_GRID: isHotLooks && <AvatarEditorHotLooksView figures={ hotLooks[figureData.gender] || [] } gender={ figureData.gender } onSelect={ figure => loadAvatarInEditor(figure, figureData.gender) } />,
                sideContainer: isWardrobeVisible && <AvatarEditorWardrobeView figureData={ figureData } savedFigures={ savedFigures } setSavedFigures={ setSavedFigures } loadAvatarInEditor={ loadAvatarInEditor } />
            } }
            onTabChange={ (context, tab) => context === MAIN_TAB_CONTEXT && selectTopCategory(tab) }
            onAction={ action =>
            {
                if(action.startsWith('tab_')) selectSubcategory(action);
                if(action === 'save') save();
                if(action === 'wardrobe') setIsWardrobeVisible(value => !value);
                if(action === 'rotate_avatar') figureData.direction = (figureData.direction + 1) % 8;
                if(action === 'avatar_name_change') setIsNameChangeVisible(true);
            } } />
    </HabboLayoutRuntimeProvider>;

    return <>
        <DraggableWindow uniqueKey="avatar-editor" handleSelector=".avatar-editor-frame .habbo-layout-frame-drag-region">
            <HabboLayoutRuntimeProvider controller={ {
                rootSize: { width: contentWidth, height: 525 },
                geometryOverrides: { maincontent: { width: contentWidth, height: 490 }}
            } }>
                <MemenuClothesView className="avatar-editor-frame nitro-avatar-editor" slots={ { maincontent: content } } onClose={ () => setIsVisible(false) } />
            </HabboLayoutRuntimeProvider>
        </DraggableWindow>
        { isNameChangeVisible && <AvatarEditorNameChangeView onClose={ () => setIsNameChangeVisible(false) } /> }
    </>;
};
