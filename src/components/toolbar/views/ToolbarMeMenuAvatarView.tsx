import { AvatarScaleType, AvatarSetType, TextureUtils } from '@nitrots/nitro-renderer';
import { FC, useEffect, useRef, useState } from 'react';
import { GetAvatarRenderManager } from '../../../api';

interface ToolbarMeMenuAvatarViewProps
{
    figure: string;
    gender: string;
}

export const ToolbarMeMenuAvatarView: FC<ToolbarMeMenuAvatarViewProps> = ({ figure, gender }) =>
{
    const imageRef = useRef<HTMLCanvasElement>();
    const etchingRef = useRef<HTMLCanvasElement>();
    const [ revision, setRevision ] = useState(0);

    useEffect(() =>
    {
        const imageCanvas = imageRef.current;
        const etchingCanvas = etchingRef.current;

        if(!imageCanvas || !etchingCanvas || !figure) return;

        let disposed = false;
        const listener = {
            resetFigure: () => !disposed && setRevision(value => value + 1),
            dispose: () => undefined,
            disposed: false
        };
        const avatar = GetAvatarRenderManager().createAvatarImage(figure, AvatarScaleType.LARGE, gender, listener);

        if(!avatar) return () => void (disposed = true);
        if(avatar.isPlaceholder()) return () =>
        {
            disposed = true;
            avatar.dispose();
        };

        avatar.setDirection(AvatarSetType.FULL, 3);
        const texture = avatar.getImage(AvatarSetType.FULL, true, 1);
        const source = texture ? TextureUtils.generateImage(texture) : null;

        avatar.dispose();

        if(!source) return () => void (disposed = true);

        const draw = () =>
        {
            if(disposed || !source.naturalWidth || !source.naturalHeight) return;

            const focused = document.createElement('canvas');
            const focusedContext = focused.getContext('2d');

            focused.width = 50;
            focused.height = 50;
            focusedContext.imageSmoothingEnabled = false;
            focusedContext.save();
            focusedContext.beginPath();
            focusedContext.arc(25, 25, 20, 0, Math.PI * 2);
            focusedContext.clip();
            focusedContext.drawImage(source, 21, 30, 50, 50, 0, 0, 50, 50);
            focusedContext.restore();

            imageCanvas.width = 44;
            imageCanvas.height = 41;
            const imageContext = imageCanvas.getContext('2d');

            imageContext.imageSmoothingEnabled = false;
            imageContext.clearRect(0, 0, 44, 41);
            imageContext.drawImage(focused, -3, -4);

            etchingCanvas.width = 44;
            etchingCanvas.height = 41;
            const etchingContext = etchingCanvas.getContext('2d');

            etchingContext.imageSmoothingEnabled = false;
            etchingContext.clearRect(0, 0, 44, 41);
            etchingContext.drawImage(focused, -3, -4);
            etchingContext.globalCompositeOperation = 'source-in';
            etchingContext.fillStyle = '#000000';
            etchingContext.fillRect(0, 0, 44, 41);
            etchingContext.globalCompositeOperation = 'source-over';
        };

        if(source.complete) draw();
        else source.addEventListener('load', draw, { once: true });

        return () =>
        {
            disposed = true;
            source.removeEventListener('load', draw);
        };
    }, [ figure, gender, revision ]);

    return <div className="toolbar-me-menu-avatar">
        <canvas ref={ etchingRef } className="toolbar-me-menu-avatar-etching" width={ 44 } height={ 41 } />
        <canvas ref={ imageRef } className="toolbar-me-menu-avatar-image" width={ 44 } height={ 41 } />
    </div>;
};
