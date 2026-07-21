import { BundleDiscountRuleset, PurchaseFromCatalogComposer } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { CatalogPurchaseState, CreateLinkEvent, DispatchUiEvent, GetClubMemberLevel, GetConfiguration, ICatalogPage, IPurchasableOffer, LocalizeText, Offer, SendMessageComposer } from '../../../../api';
import { LayoutCurrencyIcon } from '../../../../common';
import { HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { CatalogInitGiftEvent } from '../../../../events';
import { useCatalog, useNotification, usePurse } from '../../../../hooks';
import { TruffleTextView } from '../../../../truffle';
import { LayoutDefaultUbuntuView } from '../../layouts/LayoutDefaultUbuntuView';
import { PurchaseWidgetView } from '../../layouts/PurchaseWidgetView';
import { CatalogColourGridView } from './CatalogColourGridView';
import { CatalogOfferGridView } from './CatalogOfferGridView';
import { CatalogProductView } from './CatalogProductView';

interface CatalogDefaultPageViewProps
{
    page: ICatalogPage;
    height: number;
}

const colourFamily = (offer: IPurchasableOffer) => offer?.product?.furnitureData?.fullName?.split('*')[0] || '';
const colourIndex = (offer: IPurchasableOffer) => Number(offer?.product?.furnitureData?.fullName?.split('*')[1] || 0);
const displayColour = (offer: IPurchasableOffer) =>
{
    let colour = 0xFFFFFF;

    for(const candidate of offer?.product?.furnitureData?.colors || []) if(candidate !== 0xFFFFFF) colour = candidate;

    return colour;
};

const getDiscountItemsCount = (quantity: number, ruleset: BundleDiscountRuleset) =>
{
    if(!ruleset || ruleset.bundleSize <= 0) return 0;

    const bundleCount = Math.floor(quantity / ruleset.bundleSize);
    let result = bundleCount * ruleset.bundleDiscountSize;

    if(bundleCount >= ruleset.bonusThreshold)
    {
        if((quantity % ruleset.bundleSize) === (ruleset.bundleSize - 1)) result++;

        result += bundleCount - ruleset.bonusThreshold;
    }

    for(const threshold of ruleset.additionalBonusDiscountThresholdQuantities) if(quantity >= threshold) result++;

    return result;
};

const CatalogQuantityInput: FC<{ value: number; onChange: (value: number) => void }> = ({ value, onChange }) =>
{
    return <div className="catalog-ubuntu-quantity-input">
        <TruffleTextView text={ String(value) } format="u_small" color={ 0x000000 } />
        <input aria-label={ LocalizeText('catalog.bundlewidget.quantity') } inputMode="numeric" pattern="[0-9]*" value={ value } onChange={ event => onChange(Number.parseInt(event.target.value, 10)) } />
    </div>;
};

const CatalogPurchaseStrip: FC<{ offer: IPurchasableOffer }> = ({ offer }) =>
{
    const [ purchaseState, setPurchaseState ] = useState(CatalogPurchaseState.NONE);
    const { purchaseOptions = null } = useCatalog();
    const { getCurrencyAmount = null } = usePurse();
    const { simpleAlert = null } = useNotification();
    const soldOut = offer?.pricingModel === Offer.PRICING_MODEL_SINGLE && offer.product?.isUniqueLimitedItem && offer.product.uniqueLimitedItemsLeft === 0;
    const extraParameterMissing = purchaseOptions.extraParamRequired && !purchaseOptions.extraData;
    const buyEnabled = !!offer && !soldOut && !extraParameterMissing;
    const giftEnabled = buyEnabled && offer.giftable && !offer.isRentOffer && purchaseOptions.quantity === 1;

    useEffect(() => setPurchaseState(CatalogPurchaseState.NONE), [ offer ]);

    const purchase = () =>
    {
        if(!buyEnabled) return;
        if(GetClubMemberLevel() < offer.clubLevel)
        {
            CreateLinkEvent('habboUI/open/hccenter');
            return;
        }
        if((offer.priceInCredits * purchaseOptions.quantity) > getCurrencyAmount(-1))
        {
            simpleAlert(LocalizeText('catalog.alert.notenough.credits.description'), null, null, null, LocalizeText('catalog.alert.notenough.title'));
            return;
        }
        if((offer.priceInActivityPoints * purchaseOptions.quantity) > getCurrencyAmount(offer.activityPointType))
        {
            simpleAlert(LocalizeText(`catalog.alert.notenough.activitypoints.description.${ offer.activityPointType }`), null, null, null, LocalizeText(`catalog.alert.notenough.activitypoints.title.${ offer.activityPointType }`));
            return;
        }
        if(purchaseState !== CatalogPurchaseState.CONFIRM)
        {
            setPurchaseState(CatalogPurchaseState.CONFIRM);
            return;
        }

        setPurchaseState(CatalogPurchaseState.PURCHASE);
        SendMessageComposer(new PurchaseFromCatalogComposer(offer.page.pageId, offer.offerId, purchaseOptions.extraData, purchaseOptions.quantity));
    };

    return <HabboLayoutRuntimeProvider controller={ {
        rootSize: { width: 360, height: 30 },
        enabled: { buy_button: buyEnabled, gift_button: giftEnabled },
        blends: { buy_button: buyEnabled ? 1 : 0.5, gift_button: giftEnabled ? 1 : 0.5 },
        textColors: { gift_button: 0x000000 }
    } }>
        <PurchaseWidgetView
            visibility={ { selection_information: !offer, default_buttons: !!offer, gift_button: giftEnabled } }
            captions={ {
                purchase_label: purchaseState === CatalogPurchaseState.CONFIRM ? LocalizeText('catalog.marketplace.confirm_title') : LocalizeText(`catalog.purchase_confirmation.${ offer?.isRentOffer ? 'rent' : 'buy' }`)
            } }
            onAction={ name =>
            {
                if(name === 'buy_button') purchase();
                if(name === 'gift_button' && giftEnabled) DispatchUiEvent(new CatalogInitGiftEvent(offer.page.pageId, offer.offerId, purchaseOptions.extraData));
            } }
        />
    </HabboLayoutRuntimeProvider>;
};

export const CatalogDefaultPageView: FC<CatalogDefaultPageViewProps> = ({ page, height }) =>
{
    const { currentOffer = null, setCurrentOffer = null, purchaseOptions = null, setPurchaseOptions = null, bundleDiscountRuleset = null } = useCatalog();
    const [ selectedColourFamily, setSelectedColourFamily ] = useState('');
    const isColourGrouping = page.layoutCode === 'default_3x3_color_grouping';
    const displayedOffers = useMemo(() =>
    {
        if(!isColourGrouping) return page.offers;

        const seen = new Map<string, number>();
        const result: IPurchasableOffer[] = [];

        for(const offer of page.offers)
        {
            const family = colourFamily(offer);

            if(!family)
            {
                result.push(offer);
                continue;
            }
            if(!seen.has(family))
            {
                seen.set(family, result.length);
                result.push(offer);
            }
            else if(family.startsWith('bc_') && [ 0xFFFFFF, 0xFFFFFE ].includes(displayColour(offer))) result[seen.get(family)] = offer;
        }

        return result;
    }, [ isColourGrouping, page.offers ]);
    const activeFamily = selectedColourFamily || colourFamily(currentOffer);
    const familyOffers = useMemo(() => page.offers.filter(offer => activeFamily && colourFamily(offer) === activeFamily).sort((left, right) => colourIndex(left) - colourIndex(right)), [ activeFamily, page.offers ]);
    const gridSelectedOffer = isColourGrouping && currentOffer ? displayedOffers.find(offer => colourFamily(offer) === colourFamily(currentOffer)) : currentOffer;
    const bundlePurchase = GetConfiguration<boolean>('catalog.multiple.purchase.enabled', false) && !!currentOffer?.bundlePurchaseAllowed;
    const quantity = purchaseOptions.quantity;
    const maximumQuantity = bundleDiscountRuleset?.maxPurchaseSize > 0 ? bundleDiscountRuleset.maxPurchaseSize : 100;
    const soldOut = currentOffer?.pricingModel === Offer.PRICING_MODEL_SINGLE && currentOffer.product?.isUniqueLimitedItem && currentOffer.product.uniqueLimitedItemsLeft === 0;
    const itemGridHeight = Math.max(1, (isColourGrouping ? 61 : 155) + height - 460);

    const selectOffer = (offer: IPurchasableOffer) =>
    {
        if(offer.isLazy)
        {
            offer.activate();
            return;
        }

        setCurrentOffer(offer);
        setSelectedColourFamily(colourFamily(offer));
    };
    const setQuantity = (value: number) => setPurchaseOptions(previous => ({ ...previous, quantity: Math.max(1, Math.min(maximumQuantity, Number.isFinite(value) ? value : 1)) }));
    const totalCredits = (currentOffer?.priceInCredits || 0) * quantity;
    const totalPoints = (currentOffer?.priceInActivityPoints || 0) * quantity;
    const twoCurrencies = totalCredits > 0 && totalPoints > 0;
    const discountItemsCount = bundlePurchase ? getDiscountItemsCount(quantity, bundleDiscountRuleset) : 0;

    return <HabboLayoutRuntimeProvider controller={ {
        rootSize: { width: 360, height },
        geometryOverrides: isColourGrouping ? {
            itemGridWidget: { height: 61 },
            colourGridWidget: { x: 0, y: 309, width: 360, height: 91 }
        } : {}
    } }>
        <LayoutDefaultUbuntuView
            className="catalog-ubuntu-default-page"
            slots={ {
                productViewWidget: <CatalogProductView offer={ currentOffer } teaserImage={ page.localization.getImage(1) } width={ 360 } height={ 240 } />,
                itemGridWidget: <CatalogOfferGridView offers={ displayedOffers } selectedOffer={ gridSelectedOffer } width={ 360 } height={ itemGridHeight } onSelect={ selectOffer } />,
                colourGridWidget: isColourGrouping ? <CatalogColourGridView colours={ familyOffers.map(displayColour) } selectedIndex={ Math.max(0, familyOffers.findIndex(offer => offer.offerId === currentOffer?.offerId)) } width={ 360 } height={ 91 } onSelect={ index => familyOffers[index] && selectOffer(familyOffers[index]) } /> : undefined,
                purchaseWidget: !soldOut ? <CatalogPurchaseStrip offer={ currentOffer } /> : undefined,
                text_value: bundlePurchase ? <CatalogQuantityInput value={ quantity } onChange={ setQuantity } /> : undefined,
                currency_indicator_bitmap_left: twoCurrencies ? <LayoutCurrencyIcon type={ -1 } /> : undefined,
                currency_indicator_bitmap_right: bundlePurchase ? <LayoutCurrencyIcon type={ totalPoints > 0 ? currentOffer.activityPointType : -1 } /> : undefined
            } }
            visibility={ {
                colourGridWidget: isColourGrouping,
                spinnerWidget: bundlePurchase,
                totalPriceWidget: bundlePurchase,
                discountContainer: discountItemsCount > 0,
                'promo.info': discountItemsCount > 0,
                activityPointDisplayWidget: false,
                specialInfoWidget: false,
                limitedItemWidget: false,
                soldLtdItemsWidget: !!soldOut,
                purchaseWidget: !soldOut,
                builderWidget: false,
                amount_text_left: bundlePurchase && twoCurrencies,
                amount_text_right: bundlePurchase,
                currency_indicator_bitmap_left: bundlePurchase && twoCurrencies,
                currency_indicator_bitmap_right: bundlePurchase,
                plus: bundlePurchase && twoCurrencies,
                total_left: false,
                total_right: false
            } }
            captions={ {
                text_value: String(quantity),
                amount_text_left: twoCurrencies ? String(totalCredits) : '',
                amount_text_right: String(totalPoints > 0 ? totalPoints : totalCredits),
                'promo.info': discountItemsCount > 0 ? LocalizeText('shop.bonus.items.count', [ 'amount' ], [ String(discountItemsCount) ]) : ''
            } }
            onAction={ name =>
            {
                if(name === 'button_less') setQuantity(quantity - 1);
                if(name === 'button_more') setQuantity(quantity + 1);
            } }
        />
    </HabboLayoutRuntimeProvider>;
};
