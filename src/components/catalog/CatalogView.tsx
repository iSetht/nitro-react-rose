import { ILinkEventTracker } from '@nitrots/nitro-renderer';
import { FC, useEffect } from 'react';
import { AddEventLinkTracker, RemoveLinkEventTracker } from '../../api';
import { useCatalog } from '../../hooks';
import { CatalogGiftView } from './views/gift/CatalogGiftView';
import { MarketplacePostOfferView } from './views/page/layout/marketplace/MarketplacePostOfferView';
import { CatalogUbuntuView } from './views/ubuntu/CatalogUbuntuView';

export const CatalogView: FC<{}> = () =>
{
    const { isVisible = false, setIsVisible = null, openPageByName = null, openPageByOfferId = null } = useCatalog();

    useEffect(() =>
    {
        const linkTracker: ILinkEventTracker = {
            linkReceived: (url: string) =>
            {
                const parts = url.split('/');

                if(parts.length < 2) return;

                switch(parts[1])
                {
                    case 'show':
                        setIsVisible(true);
                        return;
                    case 'hide':
                        setIsVisible(false);
                        return;
                    case 'toggle':
                        setIsVisible(previous => !previous);
                        return;
                    case 'open':
                        if(parts.length > 2)
                        {
                            if(parts.length === 4 && parts[2] === 'offerId') openPageByOfferId(Number(parts[3]));
                            else openPageByName(parts[2]);
                        }
                        else setIsVisible(true);
                        return;
                }
            },
            eventUrlPrefix: 'catalog/'
        };

        AddEventLinkTracker(linkTracker);

        return () => RemoveLinkEventTracker(linkTracker);
    }, [ openPageByName, openPageByOfferId, setIsVisible ]);

    return <>
        { isVisible && <CatalogUbuntuView onClose={ () => setIsVisible(false) } /> }
        <CatalogGiftView />
        <MarketplacePostOfferView />
    </>;
};
