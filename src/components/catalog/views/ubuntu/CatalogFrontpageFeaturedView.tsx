import { FrontPageItem, RedeemVoucherMessageComposer, VoucherRedeemErrorMessageEvent, VoucherRedeemOkMessageEvent } from '@nitrots/nitro-renderer';
import { FC, useMemo, useState } from 'react';
import { GetConfiguration, ICatalogPage, LocalizeText, SendMessageComposer } from '../../../../api';
import { HabboLayoutRuntimeCollection, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useCatalog, useMessageEvent, useNotification } from '../../../../hooks';
import { LayoutFrontpageFeaturedView } from '../../layouts/LayoutFrontpageFeaturedView';

interface CatalogFrontpageFeaturedViewProps
{
    page: ICatalogPage;
    height: number;
}

export const CatalogFrontpageFeaturedView: FC<CatalogFrontpageFeaturedViewProps> = ({ page, height }) =>
{
    const [ voucher, setVoucher ] = useState('');
    const { frontPageItems = [], openPageByName = null, openPageByOfferId = null } = useCatalog();
    const { simpleAlert = null } = useNotification();
    const items = frontPageItems.slice(0, 4);
    const collection = useMemo<HabboLayoutRuntimeCollection>(() => ({
        templates: [ 'featured_item_template' ],
        items: items.slice(1).map((item, index) => ({
            key: `featured_${ index + 1 }`,
            template: 'featured_item_template',
            overrides: {
                '$self': { attributes: { name: `featured.${ index + 1 }` }},
                item_image: {
                    attributes: { name: `featured.${ index + 1 }.image` },
                    variables: { asset_uri: `\${image.library.url}${ item.itemPromoImage }` }
                },
                item_title: { attributes: { name: `featured.${ index + 1 }.title`, caption: item.itemName }},
                event_catcher_region: { attributes: { name: `featured.${ index + 1 }.action` }}
            }
        }))
    }), [ items ]);

    const selectItem = (item: FrontPageItem) =>
    {
        if(!item) return;
        if(item.type === FrontPageItem.ITEM_CATALOGUE_PAGE)
        {
            let pageName = item.catalogPageLocation;

            if(pageName === 'room_bundles_mobile') pageName = 'room_bundles';
            if(pageName === 'mobile_subscriptions') pageName = 'hc_membership';
            openPageByName(pageName);
        }
        else if(item.type === FrontPageItem.ITEM_PRODUCT_OFFER) openPageByOfferId(item.productOfferId);
    };
    const redeem = () =>
    {
        if(!voucher.length)
        {
            simpleAlert(LocalizeText('catalog.voucher.empty.desc'), null, null, null, LocalizeText('catalog.voucher.empty.title'));
            return;
        }

        SendMessageComposer(new RedeemVoucherMessageComposer(voucher));
        setVoucher('');
    };

    useMessageEvent<VoucherRedeemOkMessageEvent>(VoucherRedeemOkMessageEvent, event =>
    {
        const parser = event.getParser();
        const message = parser.productName
            ? LocalizeText('catalog.alert.voucherredeem.ok.description.furni', [ 'productName', 'productDescription' ], [ parser.productName, parser.productDescription ])
            : LocalizeText('catalog.alert.voucherredeem.ok.description');

        simpleAlert(message, null, null, null, LocalizeText('catalog.alert.voucherredeem.ok.title'));
    });
    useMessageEvent<VoucherRedeemErrorMessageEvent>(VoucherRedeemErrorMessageEvent, event =>
    {
        simpleAlert(LocalizeText(`catalog.alert.voucherredeem.error.description.${ event.getParser().errorCode }`), null, null, null, LocalizeText('catalog.alert.voucherredeem.error.title'));
    });

    return <HabboLayoutRuntimeProvider controller={ { rootSize: { width: 552, height }, collections: { itemlist_featured: collection }} }>
        <LayoutFrontpageFeaturedView
            className="catalog-ubuntu-frontpage-featured"
            slots={ {
                item_image: items[0] ? <img className="catalog-ubuntu-featured-image" src={ `${ GetConfiguration<string>('image.library.url') }${ items[0].itemPromoImage }` } alt="" draggable={ false } /> : undefined,
                voucher_code: <input className="catalog-ubuntu-voucher-input" value={ voucher } onChange={ event => setVoucher(event.target.value) } onKeyDown={ event => event.key === 'Enter' && redeem() } />
            } }
            captions={ { item_title: items[0]?.itemName || '', ctlg_txt2: page.localization.getText(1) } }
            onAction={ name =>
            {
                if(name === 'event_catcher_region') selectItem(items[0]);
                else if(name.startsWith('featured.') && name.endsWith('.action')) selectItem(items[Number(name.split('.')[1])]);
                else if(name === 'redeem') redeem();
            } }
        />
    </HabboLayoutRuntimeProvider>;
};
