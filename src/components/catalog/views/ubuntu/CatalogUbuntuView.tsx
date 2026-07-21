import { IFurnitureData, IFurnitureDataListener } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { CatalogPage, CatalogType, FilterCatalogNode, FurnitureOffer, GetConfiguration, GetOfferNodes, GetProductDataForLocalization, GetSessionDataManager, ICatalogNode, ICatalogPage, IPurchasableOffer, LocalizeText, PageLocalization, SearchResult } from '../../../../api';
import { DraggableWindow } from '../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeCollection, HabboLayoutRuntimeCollectionItem, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useCatalog } from '../../../../hooks';
import { CatalogUbuntuWithTabsView } from '../../layouts/CatalogUbuntuWithTabsView';
import { GetCatalogLayout } from '../page/layout/GetCatalogLayout';
import { CatalogClassicFrontpageView } from './CatalogClassicFrontpageView';
import { CatalogDefaultPageView } from './CatalogDefaultPageView';
import { CatalogFrontpageFeaturedView } from './CatalogFrontpageFeaturedView';

const NAVIGATION_TEMPLATES = [ 'normal_list_template', 'normal_topitem_template', 'normal_subitem_template', 'builders_club_list_template', 'builders_club_topitem_template', 'builders_club_subitem_template' ];
const safeNodeKey = (node: ICatalogNode) =>
{
    const parts: string[] = [];
    let current = node;

    while(current && current.pageName !== 'root')
    {
        const siblingIndex = current.parent?.children?.indexOf(current) ?? 0;

        parts.unshift(`${ current.pageName || 'page' }_${ current.pageId }_${ siblingIndex }`);
        current = current.parent;
    }

    return parts.join('__').replace(/[^a-zA-Z0-9_-]/g, '_');
};
const visibleChildren = (node: ICatalogNode) => node?.children?.filter(child => child.isVisible) || [];
const renderedNodeHeight = (node: ICatalogNode): number => 21 + (node.isBranch && node.isOpen ? visibleChildren(node).reduce((height, child) => height + renderedNodeHeight(child), 0) : 0);

interface NavigationRuntime
{
    collection: HabboLayoutRuntimeCollection;
    actionNodes: Map<string, ICatalogNode>;
    visibility: Record<string, boolean>;
    textColors: Record<string, number>;
    hoverTextColors: Record<string, number>;
    interactive: Record<string, boolean>;
}

const buildNavigationRuntime = (nodes: ICatalogNode[]): NavigationRuntime =>
{
    const actionNodes = new Map<string, ICatalogNode>();
    const visibility: Record<string, boolean> = {};
    const textColors: Record<string, number> = {};
    const hoverTextColors: Record<string, number> = {};
    const interactive: Record<string, boolean> = {};
    const buildItems = (items: ICatalogNode[]): HabboLayoutRuntimeCollectionItem[] => items.flatMap(node =>
    {
        const key = safeNodeKey(node);
        const actionName = `catalog.nav.${ key }`;
        const titleName = `${ actionName }.title`;
        const highlightName = `${ actionName }.highlight`;
        const dropName = `${ actionName }.drop`;
        const template = node.depth === 1 ? 'normal_topitem_template' : 'normal_subitem_template';

        actionNodes.set(actionName, node);
        visibility[highlightName] = node.isActive;
        textColors[titleName] = node.isActive ? 0xFFFFFF : (node.depth === 1 ? 0x666666 : 0x52819A);
        hoverTextColors[actionName] = 0xFFFFFF;
        interactive[dropName] = false;

        const result: HabboLayoutRuntimeCollectionItem[] = [ {
            key: `row_${ key }`,
            template,
            overrides: {
                '$self': { attributes: { name: actionName, x: '0', y: '0' }},
                SELECTION_HILIGHT: { attributes: { name: highlightName, visible: node.isActive ? 'true' : 'false' }},
                icon: {
                    attributes: { name: `${ actionName }.icon` },
                    variables: { asset_uri: `\${image.library.url}catalogue/icon_${ node.iconId }.png` }
                },
                item_title: {
                    attributes: { name: titleName, caption: node.localization },
                    variables: { text_color: node.isActive ? '0xffffff' : '0x666666', etching_color: node.isActive ? '0xffb4b4ae' : '0' }
                },
                drop_button: { attributes: { name: dropName, visible: node.isBranch ? 'true' : 'false', style: node.isOpen ? '7' : '5' }}
            }
        } ];

        if(node.isBranch)
        {
            result.push({
                key: `list_${ key }`,
                template: 'normal_list_template',
                overrides: {
                    '$self': { attributes: { name: `${ actionName }.children`, x: '0', y: '0', height: node.isOpen ? String(Math.max(1, visibleChildren(node).reduce((height, child) => height + renderedNodeHeight(child), 0))) : '1', visible: node.isOpen ? 'true' : 'false' }}
                },
                collections: {
                    '$self': { templates: NAVIGATION_TEMPLATES, items: node.isOpen ? buildItems(visibleChildren(node)) : [] }
                }
            });
        }

        return result;
    });

    return {
        collection: { templates: NAVIGATION_TEMPLATES, items: buildItems(nodes) },
        actionNodes,
        visibility,
        textColors,
        hoverTextColors,
        interactive
    };
};

const CatalogUbuntuPage: FC<{ page: ICatalogPage; height: number }> = ({ page, height }) =>
{
    if(!page) return null;
    if([ 'default_3x3', 'default_3x3_color_grouping', 'default' ].includes(page.layoutCode)) return <CatalogDefaultPageView page={ page } height={ height } />;
    if([ 'frontpage4', 'frontpage_featured' ].includes(page.layoutCode)) return <CatalogFrontpageFeaturedView page={ page } height={ height } />;
    if(page.layoutCode === 'frontpage') return <CatalogClassicFrontpageView page={ page } height={ height } />;

    return <div className="catalog-ubuntu-legacy-page">{ GetCatalogLayout(page, () => undefined) }</div>;
};

export const CatalogUbuntuView: FC<{ onClose: () => void }> = ({ onClose }) =>
{
    const [ searchValue, setSearchValue ] = useState('');
    const [ windowSize, setWindowSize ] = useState({ width: 570, height: 635 });
    const [ furnitureDatas, setFurnitureDatas ] = useState<IFurnitureData[]>([]);
    const { isBusy = false, currentType = null, rootNode = null, offersToNodes = null, currentPage = null, setCurrentPage = null, currentOffer = null, setCurrentOffer = null, activeNodes = [], searchResult = null, setSearchResult = null, activateNode = null } = useCatalog();
    const activeTopNode = activeNodes.find(node => node.parent?.pageName === 'root') || rootNode?.children?.find(node => node.isActive) || rootNode?.children?.find(node => node.isVisible);
    const activeLeafNode = activeNodes.length ? activeNodes[activeNodes.length - 1] : activeTopNode;
    const tabNodes = useMemo(() => rootNode?.children?.filter(node => node.isVisible) || [], [ rootNode ]);
    const navigationNodes = searchResult ? searchResult.filteredNodes : visibleChildren(activeTopNode);
    const navigationRuntime = useMemo(() => buildNavigationRuntime(navigationNodes), [ navigationNodes ]);
    const tabActions = useMemo(() => new Map(tabNodes.map(node => [ `catalog.tab.${ safeNodeKey(node) }`, node ])), [ tabNodes ]);
    // TopViewSelector.alignTabs() divides the style-3 tab selector's inner
    // width equally. habbo_window_layout_tab_context_3 gives that selector
    // an 8px inset on both sides of the authored 568px context.
    const tabWidths = useMemo(() => tabNodes.map((_node, index) =>
    {
        if(!tabNodes.length) return 0;

        const left = Math.floor((552 * index) / tabNodes.length);
        const right = Math.floor((552 * (index + 1)) / tabNodes.length);

        return right - left;
    }), [ tabNodes ]);
    const tabPositions = useMemo(() => tabWidths.map((_width, index) => 8 + Math.floor((552 * index) / Math.max(1, tabNodes.length))), [ tabNodes.length, tabWidths ]);
    const tabCollection = useMemo<HabboLayoutRuntimeCollection>(() => ({
        templates: [ 'tab_button' ],
        items: tabNodes.map((node, index) => ({
            key: `tab_${ safeNodeKey(node) }`,
            template: 'tab_button',
            overrides: { '$self': { attributes: { name: `catalog.tab.${ safeNodeKey(node) }`, caption: node.localization, x: String(tabPositions[index]), width: String(tabWidths[index]) }}}
        }))
    }), [ tabNodes, tabPositions, tabWidths ]);
    const tabSelected = useMemo(() => Object.fromEntries(tabNodes.map(node => [ `catalog.tab.${ safeNodeKey(node) }`, node === activeTopNode ])), [ activeTopNode, tabNodes ]);
    const tabGeometry = useMemo(() => Object.fromEntries(tabNodes.map((node, index) => [ `catalog.tab.${ safeNodeKey(node) }`, { x: tabPositions[index], width: tabWidths[index] } ])), [ tabNodes, tabPositions, tabWidths ]);
    const widePage = currentPage && [ 'frontpage4', 'frontpage_featured' ].includes(currentPage.layoutCode);
    const pageWidth = widePage ? 552 : 360;
    const pageHeight = windowSize.height - 175;
    const showBusy = isBusy && !currentPage;

    useEffect(() =>
    {
        const sessionDataManager = GetSessionDataManager();
        let disposed = false;
        const listener: IFurnitureDataListener = {
            loadFurnitureData: () =>
            {
                if(disposed) return;

                const loaded = sessionDataManager.getAllFurnitureData(listener);

                if(loaded) setFurnitureDatas(loaded);
            }
        };
        const loaded = sessionDataManager.getAllFurnitureData(listener);

        if(loaded) setFurnitureDatas(loaded);

        return () =>
        {
            disposed = true;
            sessionDataManager.removePendingFurniDataListener(listener);
        };
    }, []);

    useEffect(() =>
    {
        const normalizedSearch = searchValue.toLocaleLowerCase().replace(/\s/g, '');

        if(normalizedSearch.length < 3)
        {
            setSearchResult(null);
            return;
        }

        const timeout = setTimeout(() =>
        {
            if(!furnitureDatas?.length || !rootNode || !offersToNodes) return;

            const foundFurniture: IFurnitureData[] = [];

            for(const furniture of furnitureDatas)
            {
                if(currentType === CatalogType.NORMAL && furniture.excludeDynamic) continue;

                const productName = GetProductDataForLocalization(furniture.className)?.name || '';
                const searchable = [ furniture.name, productName ].join(' ').toLocaleLowerCase();

                if(!searchable.includes(normalizedSearch)) continue;
                const purchaseNodes = GetOfferNodes(offersToNodes, furniture.purchaseOfferId);
                const rentNodes = GetOfferNodes(offersToNodes, furniture.rentOfferId);

                if(!purchaseNodes.length && !rentNodes.length) continue;
                if(furniture.className.startsWith('bc_')) continue;

                foundFurniture.push(furniture);
                if(foundFurniture.length === 400) break;
            }

            const offers: IPurchasableOffer[] = foundFurniture.map(furniture =>
            {
                const purchaseOfferId = GetOfferNodes(offersToNodes, furniture.purchaseOfferId).length ? furniture.purchaseOfferId : -1;
                const offerId = purchaseOfferId > -1 ? purchaseOfferId : furniture.rentOfferId;

                return new FurnitureOffer(furniture, offerId, purchaseOfferId === -1);
            });
            const nodes: ICatalogNode[] = [];

            FilterCatalogNode(normalizedSearch, [], rootNode, nodes);
            const filteredNodes = nodes.filter(node => node.isVisible);
            const localizedResult = LocalizeText('catalog.search.results', [ 'count', 'needle' ], [ String(offers.length), searchValue ]);
            const page = new CatalogPage(-1, 'default_3x3', new PageLocalization([ 'catalog_header_roombuilder', 'credits_v3_teaser' ], [ localizedResult ]), offers, false, 1);

            setSearchResult(new SearchResult(normalizedSearch, offers, filteredNodes));
            setCurrentOffer(null);
            setCurrentPage(page);
        }, 50);

        return () => clearTimeout(timeout);
    }, [ currentType, furnitureDatas, offersToNodes, rootNode, searchValue, setCurrentOffer, setCurrentPage, setSearchResult ]);

    const pageHeaderTitle = searchResult ? LocalizeText('catalog.search.header') : activeLeafNode?.localization || LocalizeText('catalog.title');
    const imageLibraryUrl = GetConfiguration<string>('image.library.url');

    return <DraggableWindow uniqueKey="catalog" handleSelector=".catalog-ubuntu-layout .habbo-layout-frame-caption">
        <HabboLayoutRuntimeProvider controller={ {
            rootSize: windowSize,
            colors: { catalog_main_container: 4296112 },
            backgroundColors: { 'catalog.header.background.border': 4281819765, 'catalog.header.background.body': 4279123794 },
            geometryOverrides: {
                layoutContainer: { x: widePage ? 10 : 200, width: pageWidth },
                ...tabGeometry
            },
            collections: {
                navigationList: navigationRuntime.collection,
                tab_context: tabCollection
            },
            textColors: navigationRuntime.textColors,
            hoverTextColors: navigationRuntime.hoverTextColors,
            selected: tabSelected,
            interactive: navigationRuntime.interactive,
            onResize: setWindowSize
        } }>
            <CatalogUbuntuWithTabsView
                className="catalog-ubuntu-layout"
                captions={ {
                    catalog_main_container: showBusy ? LocalizeText('generic.loading') : LocalizeText('catalog.title'),
                    'catalog.header.title': pageHeaderTitle,
                    'catalog.header.description': currentPage?.localization?.getText(0) || ''
                } }
                visibility={ {
                    'catalog.mode.header': true,
                    'builder.mode.header': false,
                    navigationContainer: !widePage,
                    searchContainer: !widePage,
                    search_waiting_for_results_mask: showBusy,
                    'search.helper': !searchValue.length,
                    normal_list_template: false,
                    normal_topitem_template: false,
                    normal_subitem_template: false,
                    builders_club_list_template: false,
                    builders_club_topitem_template: false,
                    builders_club_subitem_template: false
                } }
                slots={ {
                    'catalog.header.image': currentPage?.localization?.getImage(0) ? <img className="catalog-ubuntu-header-image" src={ currentPage.localization.getImage(0) } alt="" draggable={ false } /> : undefined,
                    'catalog.header.icon': activeLeafNode ? <img className="catalog-ubuntu-header-icon" src={ `${ imageLibraryUrl }catalogue/icon_${ activeLeafNode.iconId }.png` } alt="" draggable={ false } /> : undefined,
                    'search.input': <input className="catalog-ubuntu-search-input" value={ searchValue } onChange={ event => setSearchValue(event.target.value) } />,
                    'search.clear.icon': <HabboBitmapView assetName={ searchValue.length ? 'icons_close' : 'common_small_pen' } alt="" stretchedX={ false } stretchedY={ false } />,
                    layoutContainer: <CatalogUbuntuPage page={ currentPage } height={ pageHeight } />
                } }
                onAction={ name =>
                {
                    const tabNode = tabActions.get(name);
                    const navigationNode = navigationRuntime.actionNodes.get(name);

                    if(tabNode)
                    {
                        setSearchValue('');
                        setSearchResult(null);
                        activateNode(tabNode);
                    }
                    else if(navigationNode)
                    {
                        setSearchValue('');
                        setSearchResult(null);
                        activateNode(navigationNode);
                    }
                    else if(name === 'clear_search_button') setSearchValue('');
                } }
                onClose={ onClose }
            />
        </HabboLayoutRuntimeProvider>
    </DraggableWindow>;
};
