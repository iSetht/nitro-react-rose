import { RedeemVoucherMessageComposer } from '@nitrots/nitro-renderer';
import { FC, useState } from 'react';
import { ICatalogPage, LocalizeText, SendMessageComposer } from '../../../../api';
import { HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useNotification } from '../../../../hooks';
import { CtlgFrontpage4View } from '../../layouts/CtlgFrontpage4View';

export const CatalogClassicFrontpageView: FC<{ page: ICatalogPage; height: number }> = ({ page, height }) =>
{
    const [ voucher, setVoucher ] = useState('');
    const { simpleAlert = null } = useNotification();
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

    return <HabboLayoutRuntimeProvider controller={ { rootSize: { width: 360, height }} }>
        <CtlgFrontpage4View
            slots={ {
                ctlg_teaserimg_1: page.localization.getImage(1) ? <img className="catalog-ubuntu-teaser-image" src={ page.localization.getImage(1) } alt="" draggable={ false } /> : undefined,
                voucher_code: <input className="catalog-ubuntu-voucher-input" value={ voucher } onChange={ event => setVoucher(event.target.value) } onKeyDown={ event => event.key === 'Enter' && redeem() } />
            } }
            captions={ { ctlg_txt1: page.localization.getText(0), ctlg_txt2: page.localization.getText(1) } }
            onAction={ name => name === 'redeem' && redeem() }
        />
    </HabboLayoutRuntimeProvider>;
};
