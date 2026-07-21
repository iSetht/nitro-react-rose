import { FC, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { IPurchasableOffer, Offer, Product, ProductTypeEnum } from '../../../../api';
import { LayoutCurrencyIcon } from '../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider, resolveHabboNodeSkin } from '../../../../common/habbo';
import { GridItemView } from '../../layouts/GridItemView';
import { GridItemWithPriceMultiView } from '../../layouts/GridItemWithPriceMultiView';
import { GridItemWithPriceView } from '../../layouts/GridItemWithPriceView';
import { ItemGridWidgetView } from '../../layouts/ItemGridWidgetView';
import { CatalogProductIconView } from './CatalogProductIconView';

interface CatalogOfferGridViewProps
{
    offers: IPurchasableOffer[];
    selectedOffer: IPurchasableOffer;
    width: number;
    height: number;
    onSelect: (offer: IPurchasableOffer) => void;
}

interface CatalogOfferGridItemViewProps
{
    offer: IPurchasableOffer;
    selected: boolean;
    bundleNumber: number;
    onSelect: () => void;
}

const clubSkin = (level: number) => level > 0 ? resolveHabboNodeSkin({ type: 'icon', attributes: { style: String(level === 1 ? 11 : 12) }}) : null;

const CatalogOfferGridItemView: FC<CatalogOfferGridItemViewProps> = ({ offer, selected, bundleNumber, onSelect }) =>
{
    const product = offer.product;
    const isBundle = offer.pricingModel === Offer.PRICING_MODEL_BUNDLE;
    const isMulti = offer.pricingModel === Offer.PRICING_MODEL_MULTI || (product?.productCount > 1);
    const isLimited = !!product?.isUniqueLimitedItem;
    const isSoldOut = isLimited && product.uniqueLimitedItemsLeft === 0;
    const hasPrice = offer.priceInCredits > 0 || offer.priceInActivityPoints > 0;
    const hasTwoPrices = offer.priceInCredits > 0 && offer.priceInActivityPoints > 0;
    const addonAsset = offer.products.length > 1 && (offer.badgeCode || offer.products.some(entry => entry.productType === ProductTypeEnum.EFFECT && entry.productClassId === Product.EFFECT_CLASSID_NINJA_DISAPPEAR))
        ? (offer.badgeCode ? 'catalog_icon_badge_included' : 'catalog_icon_ninja_effect_included')
        : '';
    const controller = {
        colors: selected ? { border_outline: 6538729 } : {},
        geometryOverrides: offer.clubLevel === 1 ? { clubLevelIcon: { x: 18 }} : {},
        skinOverrides: offer.clubLevel > 0 ? { clubLevelIcon: clubSkin(offer.clubLevel) } : {}
    };
    const slots = {
        image: <CatalogProductIconView offer={ offer } />,
        badge_add_on: addonAsset ? <HabboBitmapView assetName={ addonAsset } alt="" stretchedX={ false } stretchedY={ false } /> : undefined,
        currency_indicator_bitmap_left: hasTwoPrices ? <LayoutCurrencyIcon type={ -1 } /> : undefined,
        currency_indicator_bitmap_right: <LayoutCurrencyIcon type={ offer.priceInActivityPoints > 0 ? offer.activityPointType : -1 } />
    };
    const visibility = {
        ITEM_HILIGHT: selected,
        ITEM_HILIGHT_TOP: false,
        multiContainer: isMulti,
        bundleCounter: isBundle,
        clubLevelIcon: offer.clubLevel > 0,
        badge_add_on: !!addonAsset,
        unique_item_background_bitmap: isLimited,
        unique_item_overlay_container: false,
        unique_item_sold_out_bitmap: isSoldOut,
        small_container: true,
        wide_container: false
    };
    const captions = {
        bundleCounter: isBundle ? String(bundleNumber) : '',
        multiCounter: isMulti ? `x${ product?.productCount || 1 }` : '',
        amount_text_left: hasTwoPrices ? String(offer.priceInCredits) : '',
        amount_text_right: String(offer.priceInActivityPoints > 0 ? offer.priceInActivityPoints : offer.priceInCredits)
    };
    const commonProps = { slots, visibility, captions, onAction: onSelect };

    return <HabboLayoutRuntimeProvider controller={ controller }>
        { !hasPrice && <GridItemView { ...commonProps } /> }
        { hasPrice && !hasTwoPrices && <GridItemWithPriceView { ...commonProps } /> }
        { hasTwoPrices && <GridItemWithPriceMultiView { ...commonProps } /> }
    </HabboLayoutRuntimeProvider>;
};

export const CatalogOfferGridView: FC<CatalogOfferGridViewProps> = ({ offers, selectedOffer, width, height, onSelect }) =>
{
    const gridRef = useRef<HTMLDivElement>();
    const [ availableWidth, setAvailableWidth ] = useState(Math.max(1, width - 8));
    const bundleNumbers = useMemo(() =>
    {
        let counter = 0;

        return new Map(offers.map(offer => [ offer.offerId, offer.pricingModel === Offer.PRICING_MODEL_BUNDLE ? ++counter : 0 ]));
    }, [ offers ]);
    const itemMetrics = useMemo(() => offers.map(offer =>
    {
        const hasPrice = offer.priceInCredits > 0 || offer.priceInActivityPoints > 0;

        return { width: hasPrice ? 53 : 36, height: hasPrice ? 74 : 36 };
    }), [ offers ]);
    const gridLayout = useMemo(() =>
    {
        const columns: { width: number; x: number; height: number }[] = [];

        for(const metric of itemMetrics)
        {
            const right = columns.reduce((maximum, column) => Math.max(maximum, column.x + column.width), 0);

            if(!columns.length || (right + 3 + metric.width) <= availableWidth)
            {
                columns.push({ width: metric.width, x: columns.length ? columns[columns.length - 1].x + columns[columns.length - 1].width + 3 : 0, height: 0 });
            }
            else break;
        }

        const columnCount = Math.max(1, columns.length);

        itemMetrics.forEach((metric, index) => columns[index % columnCount].width = Math.max(columns[index % columnCount].width, metric.width));
        columns.forEach((column, index) => column.x = index ? columns[index - 1].x + columns[index - 1].width + 3 : 0);

        const positions = itemMetrics.map((metric, index) =>
        {
            const column = columns[index % columnCount];
            const position = { x: column.x, y: column.height };

            column.height += metric.height;

            return position;
        });

        return { positions, height: columns.reduce((maximum, column) => Math.max(maximum, column.height), 0) };
    }, [ availableWidth, itemMetrics ]);

    useLayoutEffect(() =>
    {
        const grid = gridRef.current;

        if(!grid) return;

        const update = () => setAvailableWidth(Math.max(1, Math.round(grid.clientWidth)));
        const observer = new ResizeObserver(update);

        observer.observe(grid);
        update();

        return () => observer.disconnect();
    }, []);

    return <HabboLayoutRuntimeProvider controller={ { rootSize: { width, height }} }>
        <ItemGridWidgetView className="catalog-ubuntu-item-grid-widget" slots={ {
            itemGrid: <div ref={ gridRef } className="catalog-ubuntu-offer-grid" style={ { height: gridLayout.height } }>
                { offers.map((offer, index) => <div key={ offer.offerId } className="catalog-ubuntu-grid-item" style={ { left: gridLayout.positions[index]?.x || 0, top: gridLayout.positions[index]?.y || 0 } }>
                    <CatalogOfferGridItemView offer={ offer } selected={ selectedOffer?.offerId === offer.offerId } bundleNumber={ bundleNumbers.get(offer.offerId) } onSelect={ () => onSelect(offer) } />
                </div>) }
            </div>
        } } />
    </HabboLayoutRuntimeProvider>;
};
