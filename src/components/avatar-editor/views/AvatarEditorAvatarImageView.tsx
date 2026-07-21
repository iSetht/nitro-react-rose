import { AvatarScaleType, AvatarSetType, NitroSprite, TextureUtils } from '@nitrots/nitro-renderer';
import { FC, useEffect, useRef, useState } from 'react';
import { GetAvatarRenderManager } from '../../../api';

export const AVATAR_EDITOR_THUMBNAIL_SCALE = 0.5;

export interface AvatarEditorAvatarImageViewProps
{
    figure: string;
    gender: string;
    direction?: number;
    width: number;
    height: number;
    avatarScale?: string;
    scale?: number;
    smoothing?: boolean;
    offsetY?: number;
    showShadow?: boolean;
    shadowOffsetY?: number;
    verticalAlign?: 'center' | 'bottom';
    className?: string;
}

export const AvatarEditorAvatarImageView: FC<AvatarEditorAvatarImageViewProps> = props =>
{
    const { figure, gender, direction = 4, width, height, avatarScale = AvatarScaleType.LARGE, scale = 1, smoothing = false, offsetY = 0, showShadow = false, shadowOffsetY = 0, verticalAlign = 'center', className = '' } = props;
    const canvasRef = useRef<HTMLCanvasElement>();
    const [ revision, setRevision ] = useState(0);

    useEffect(() =>
    {
        const canvas = canvasRef.current;

        if(!canvas || !figure) return;

        let disposed = false;
        const listener = {
            resetFigure: () => !disposed && setRevision(value => value + 1),
            dispose: () => undefined,
            disposed: false
        };
        const avatarImage = GetAvatarRenderManager().createAvatarImage(figure, avatarScale, gender, listener);

        if(!avatarImage) return () =>
        {
            disposed = true;
        };

        avatarImage.setDirection(AvatarSetType.FULL, direction);

        const source = avatarImage.getCroppedImage(AvatarSetType.FULL);
        const shadowAsset = showShadow ? avatarImage.getAsset(avatarScale === AvatarScaleType.LARGE ? 'h_std_sd_1_0_0' : 'sh_std_sd_1_0_0') : null;
        let shadowSource: HTMLImageElement = null;

        if(shadowAsset?.texture)
        {
            const shadowSprite = new NitroSprite(shadowAsset.texture);

            shadowSource = TextureUtils.generateImage(shadowSprite);
            shadowSprite.destroy();
        }

        avatarImage.dispose();

        if(!source) return () =>
        {
            disposed = true;
        };

        const draw = () =>
        {
            if(disposed || !source.naturalWidth || !source.naturalHeight) return;

            const renderedWidth = Math.max(1, Math.round(source.naturalWidth * scale));
            const renderedHeight = Math.max(1, Math.round(source.naturalHeight * scale));
            const destinationX = Math.round((width - renderedWidth) / 2);
            const destinationY = (verticalAlign === 'bottom' ? height - renderedHeight : Math.round((height - renderedHeight) / 2)) + offsetY;
            const context = canvas.getContext('2d');

            canvas.width = width;
            canvas.height = height;
            context.imageSmoothingEnabled = smoothing;
            context.clearRect(0, 0, width, height);

            if(shadowSource?.complete && shadowSource.naturalWidth && shadowSource.naturalHeight)
            {
                const shadowWidth = Math.max(1, Math.round(shadowSource.naturalWidth * scale));
                const shadowHeight = Math.max(1, Math.round(shadowSource.naturalHeight * scale));
                const shadowX = Math.round((width - shadowWidth) / 2);
                const shadowY = destinationY + renderedHeight - Math.round(shadowHeight * 0.65) + shadowOffsetY;

                context.save();
                context.globalAlpha = 50 / 255;
                context.drawImage(shadowSource, shadowX, shadowY, shadowWidth, shadowHeight);
                context.restore();
            }

            context.drawImage(source, destinationX, destinationY, renderedWidth, renderedHeight);
        };

        if(source.complete) draw();
        else source.addEventListener('load', draw, { once: true });
        if(shadowSource && !shadowSource.complete) shadowSource.addEventListener('load', draw, { once: true });

        return () =>
        {
            disposed = true;
            source.removeEventListener('load', draw);
            shadowSource?.removeEventListener('load', draw);
        };
    }, [ avatarScale, direction, figure, gender, height, offsetY, revision, scale, shadowOffsetY, showShadow, smoothing, verticalAlign, width ]);

    return <canvas ref={ canvasRef } className={ `${ className } ${ smoothing ? 'avatar-editor-avatar-smooth' : '' }`.trim() } width={ width } height={ height } />;
};
