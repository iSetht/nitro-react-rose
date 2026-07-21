import { AvatarScaleType, AvatarSetType } from '@nitrots/nitro-renderer';
import { FC, useEffect, useRef, useState } from 'react';
import { GetAvatarRenderManager, IPurchasableOffer, Offer, ProductTypeEnum } from '../../../../api';
import { HabboBitmapView } from '../../../../common/habbo';

interface CatalogProductIconViewProps
{
    offer: IPurchasableOffer;
    width?: number;
    height?: number;
}

const CatalogRobotIconView: FC<{ figure: string; width: number; height: number }> = ({ figure, width, height }) =>
{
    const canvasRef = useRef<HTMLCanvasElement>();
    const [ revision, setRevision ] = useState(0);

    useEffect(() =>
    {
        const canvas = canvasRef.current;

        if(!canvas || !figure) return;

        let disposed = false;
        const listener = { resetFigure: () => !disposed && setRevision(value => value + 1), dispose: () => undefined, disposed: false };
        const avatar = GetAvatarRenderManager().createAvatarImage(figure, AvatarScaleType.LARGE, null, listener);

        if(!avatar) return () => 
        {
            disposed = true; 
        };

        const source = avatar.getCroppedImage(AvatarSetType.HEAD, 0.5);

        avatar.dispose();

        const draw = () =>
        {
            if(disposed || !source?.naturalWidth || !source?.naturalHeight) return;

            const context = canvas.getContext('2d');

            canvas.width = width;
            canvas.height = height;
            context.imageSmoothingEnabled = false;
            context.clearRect(0, 0, width, height);
            context.drawImage(source, Math.trunc((width - source.naturalWidth) / 2), Math.trunc((height - source.naturalHeight) / 2));
        };

        if(source?.complete) draw();
        else source?.addEventListener('load', draw, { once: true });

        return () =>
        {
            disposed = true;
            source?.removeEventListener('load', draw);
        };
    }, [ figure, height, revision, width ]);

    return <canvas ref={ canvasRef } width={ width } height={ height } />;
};

export const CatalogProductIconView: FC<CatalogProductIconViewProps> = ({ offer, width = 36, height = 36 }) =>
{
    if(!offer) return null;
    if(offer.pricingModel === Offer.PRICING_MODEL_BUNDLE) return <HabboBitmapView assetName="ctlg_pic_deal_icon_narrow" alt="" stretchedX={ false } stretchedY={ false } />;

    const product = offer.product;

    if(!product) return null;
    if(product.productType === ProductTypeEnum.ROBOT) return <CatalogRobotIconView figure={ product.extraParam } width={ width } height={ height } />;

    const iconUrl = product.getIconUrl(offer);

    return iconUrl ? <img className="catalog-ubuntu-product-icon" src={ iconUrl } alt="" draggable={ false } /> : null;
};
