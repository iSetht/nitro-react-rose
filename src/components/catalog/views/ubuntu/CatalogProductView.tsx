import { RoomObjectVariable, Vector3d } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { FurniCategory, GetAvatarRenderManager, GetConfiguration, GetRoomEngine, GetSessionDataManager, IPurchasableOffer, Offer, ProductTypeEnum } from '../../../../api';
import { LayoutCurrencyIcon, LayoutRoomPreviewerView } from '../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider, measureHabboText } from '../../../../common/habbo';
import { useCatalog } from '../../../../hooks';
import { resolveHabboXmlTextStyle } from '../../../../truffle';
import { GridItemView } from '../../layouts/GridItemView';
import { PriceDisplayView } from '../../layouts/PriceDisplayView';
import { PriceDisplayWidgetView } from '../../layouts/PriceDisplayWidgetView';
import { ProductViewWidgetView } from '../../layouts/ProductViewWidgetView';

interface CatalogProductViewProps
{
    offer: IPurchasableOffer;
    teaserImage: string;
    width: number;
    height: number;
}

const PRICE_AMOUNT_FORMAT = resolveHabboXmlTextStyle('u_bold');

const getSeasonalCurrencyPriceColor = (activityPointType: number) =>
{
    if(activityPointType < 101 || activityPointType > 105) return 9032648;

    const seasonalCurrencyId = GetConfiguration<string>(`seasonalcurrency.id.${ activityPointType }`, '');

    if(!seasonalCurrencyId) return 9032648;

    const currencyColor = GetConfiguration<string>(`seasonalcurrency.${ seasonalCurrencyId }.color`, '');

    if(!currencyColor) return 9032648;

    return parseInt(GetConfiguration<string>(`seasonalcurrency.preset.${ currencyColor }.border`, '').replace(/^#/, ''), 16) >>> 0;
};

const getPriceColor = (offer: IPurchasableOffer) =>
{
    let color = 0xFFFFFF;

    if(offer.priceInActivityPoints === 0) color = 14992765;
    if(offer.priceInCredits === 0)
    {
        if(offer.activityPointType === 0) color = 11257559;
        else color = getSeasonalCurrencyPriceColor(offer.activityPointType);
    }

    return color;
};

const CatalogProductPriceView: FC<{ offer: IPurchasableOffer }> = ({ offer }) =>
{
    const prices = useMemo(() =>
    {
        const result: { amount: number; unit: number }[] = [];

        if(offer.priceInCredits > 0) result.push({ amount: offer.priceInCredits, unit: -1 });
        if(offer.priceInActivityPoints > 0) result.push({ amount: offer.priceInActivityPoints, unit: offer.activityPointType });
        if(!result.length) result.push({ amount: 0, unit: -1 });

        return result;
    }, [ offer ]);
    const firstCaption = String(prices[0].amount);
    const secondCaption = prices[1] ? `+ ${ prices[1].amount }` : '';
    const amountWidth = (caption: string) => (measureHabboText(caption, PRICE_AMOUNT_FORMAT)?.textWidth || 2) + 2;
    // ItemListController lays out the two authored edge spacers, 22px icons,
    // captions, and 1px inter-item spacing before resizing price_box_new.
    const innerWidth = prices.length > 1
        ? 52 + amountWidth(firstCaption) + amountWidth(secondCaption)
        : 28 + amountWidth(firstCaption);
    const outerWidth = innerWidth + 6;

    return <div className="catalog-ubuntu-product-price">
        <HabboLayoutRuntimeProvider controller={ {
            rootSize: { width: outerWidth, height: 29 },
            geometryOverrides: {
                '0': { x: 0, y: 0, width: outerWidth, height: 29 },
                '0.0': { width: outerWidth, height: 29 },
                price_box_new: { width: innerWidth, height: 21 }
            },
            colors: { '0': getPriceColor(offer) }
        } }>
            <PriceDisplayWidgetView slots={ {
                price_box_new: <HabboLayoutRuntimeProvider controller={ {} }>
                    <PriceDisplayView
                        captions={ { amount_0: firstCaption, amount_1: secondCaption } }
                        visibility={ { amount_1: prices.length > 1, unit_1: prices.length > 1 } }
                        slots={ {
                            unit_0: <LayoutCurrencyIcon type={ prices[0].unit } />,
                            unit_1: prices[1] ? <LayoutCurrencyIcon type={ prices[1].unit } /> : undefined
                        } } />
                </HabboLayoutRuntimeProvider>
            } } />
        </HabboLayoutRuntimeProvider>
    </div>;
};

export const CatalogProductView: FC<CatalogProductViewProps> = ({ offer, teaserImage, width, height }) =>
{
    const { roomPreviewer = null, purchaseOptions = null } = useCatalog();
    const [ avatarDirection, setAvatarDirection ] = useState(2);
    const product = offer?.product;
    const isBundle = offer?.pricingModel === Offer.PRICING_MODEL_BUNDLE;
    const showRoomCanvas = !!product && !isBundle && [ ProductTypeEnum.FLOOR, ProductTypeEnum.WALL, ProductTypeEnum.EFFECT ].includes(product.productType);
    const avatarPreview = !!product && (product.productType === ProductTypeEnum.EFFECT || product.furnitureData?.specialType === FurniCategory.FIGURE_PURCHASABLE_SET);
    const canRotate = !!product && showRoomCanvas;
    const multiplePurchaseEnabled = GetConfiguration<boolean>('catalog.multiple.purchase.enabled', false);
    const showPrice = !!offer && !(multiplePurchaseEnabled && offer.bundlePurchaseAllowed);

    useEffect(() =>
    {
        if(!offer || isBundle || !roomPreviewer || !product) return;

        roomPreviewer.reset(false);

        switch(product.productType)
        {
            case ProductTypeEnum.FLOOR:
                if(!product.furnitureData) return;
                if(product.furnitureData.specialType === FurniCategory.FIGURE_PURCHASABLE_SET)
                {
                    const furniData = GetSessionDataManager().getFloorItemData(product.furnitureData.id);
                    const figureSets = furniData.customParams.split(',').map(Number).filter(id => GetAvatarRenderManager().isValidFigureSetForGender(id, GetSessionDataManager().gender));
                    const figure = GetAvatarRenderManager().getFigureStringWithFigureIds(GetSessionDataManager().figure, GetSessionDataManager().gender, figureSets);

                    roomPreviewer.addAvatarIntoRoom(figure, product.productClassId);
                }
                else roomPreviewer.addFurnitureIntoRoom(product.productClassId, new Vector3d(90), purchaseOptions.previewStuffData, product.extraParam);
                return;
            case ProductTypeEnum.WALL:
                if(!product.furnitureData) return;
                if([ FurniCategory.WALL_PAPER, FurniCategory.FLOOR, FurniCategory.LANDSCAPE ].includes(product.furnitureData.specialType))
                {
                    const roomEngine = GetRoomEngine();
                    const wallType = product.furnitureData.specialType === FurniCategory.WALL_PAPER
                        ? product.extraParam
                        : roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_WALL_TYPE) || '101';
                    const floorType = product.furnitureData.specialType === FurniCategory.FLOOR
                        ? product.extraParam
                        : roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_FLOOR_TYPE) || '101';
                    const landscapeType = product.furnitureData.specialType === FurniCategory.LANDSCAPE
                        ? product.extraParam
                        : roomEngine.getRoomInstanceVariable<string>(roomEngine.activeRoomId, RoomObjectVariable.ROOM_LANDSCAPE_TYPE) || '1.1';

                    roomPreviewer.updateRoomWallsAndFloorVisibility(true, true);
                    roomPreviewer.updateObjectRoom(floorType, wallType, landscapeType);

                    if(product.furnitureData.specialType === FurniCategory.LANDSCAPE)
                    {
                        const windowData = GetSessionDataManager().getWallItemDataByName('ads_twi_windw');

                        if(windowData) roomPreviewer.addWallItemIntoRoom(windowData.id, new Vector3d(90), windowData.customParams);
                    }

                    return;
                }
                roomPreviewer.addWallItemIntoRoom(product.productClassId, new Vector3d(90), product.extraParam);
                return;
            case ProductTypeEnum.EFFECT:
                roomPreviewer.addAvatarIntoRoom(GetSessionDataManager().figure, product.productClassId);
                return;
        }
    }, [ isBundle, offer, product, purchaseOptions.previewStuffData, roomPreviewer ]);

    const rotate = (direction: number) =>
    {
        if(!roomPreviewer || !product) return;
        if(avatarPreview)
        {
            const nextDirection = (avatarDirection + direction + 8) % 8;

            setAvatarDirection(nextDirection);
            roomPreviewer.updateAvatarDirection(nextDirection, nextDirection);
        }
        else roomPreviewer.changeRoomObjectDirection();
    };
    const previewImage = isBundle
        ? <HabboBitmapView assetName="ctlg_dyndeal_background" alt="" />
        : teaserImage ? <img className="catalog-ubuntu-teaser-image" src={ teaserImage } alt="" draggable={ false } /> : null;

    return <HabboLayoutRuntimeProvider controller={ {
        rootSize: { width, height },
        enabled: { rotate_avatar_left: canRotate, rotate_avatar_right: canRotate },
        appendedSlots: { main_container: showPrice ? <CatalogProductPriceView offer={ offer } /> : undefined }
    } }>
        <ProductViewWidgetView
            className="catalog-ubuntu-product-view-widget"
            captions={ { ctlg_product_name: offer?.localizationName || '', ctlg_description: offer?.localizationDescription || '' } }
            visibility={ {
                room_canvas_container: showRoomCanvas,
                room_canvas: showRoomCanvas,
                rotate_avatar_left: showRoomCanvas,
                rotate_avatar_right: showRoomCanvas,
                toggle_preview_magic: avatarPreview,
                toggle_preview_zoom: avatarPreview,
                bundleGrid: isBundle,
                product_image_widget: false,
                tradeable_icon: false,
                recyclable_icon: false
            } }
            slots={ {
                ctlg_teaserimg_1: previewImage,
                room_canvas: showRoomCanvas && roomPreviewer ? <LayoutRoomPreviewerView roomPreviewer={ roomPreviewer } bare fitHeight /> : undefined,
                bundleGrid: isBundle ? <div className="catalog-ubuntu-bundle-grid">{ offer.products.filter(entry => entry.productType !== ProductTypeEnum.BADGE).map((entry, index) => <GridItemView key={ index } visibility={ { clubLevelIcon: false, ITEM_HILIGHT: false, ITEM_HILIGHT_TOP: false, multiContainer: entry.productCount > 1 } } captions={ { multiCounter: entry.productCount > 1 ? `x${ entry.productCount }` : '' } } slots={ { image: entry.getIconUrl(offer) ? <img className="catalog-ubuntu-product-icon" src={ entry.getIconUrl(offer) } alt="" draggable={ false } /> : undefined } } />) }</div> : undefined
            } }
            onAction={ name =>
            {
                if(name === 'rotate_avatar_left') rotate(1);
                if(name === 'rotate_avatar_right') rotate(-1);
                if(name === 'room_canvas_container') roomPreviewer?.changeRoomObjectState?.();
            } }
        />
    </HabboLayoutRuntimeProvider>;
};
