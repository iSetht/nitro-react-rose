import { ColorConverter, GetTicker, IRoomRenderingCanvas, RoomPreviewer, TextureUtils } from '@nitrots/nitro-renderer';
import { FC, MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';

export interface LayoutRoomPreviewerViewProps
{
    roomPreviewer: RoomPreviewer;
    height?: number;
    fitHeight?: boolean;
    bare?: boolean;
    children?: ReactNode;
}

export const LayoutRoomPreviewerView: FC<LayoutRoomPreviewerViewProps> = props =>
{
    const { roomPreviewer = null, height = 0, fitHeight = false, bare = false, children = null } = props;
    const [ renderingCanvas, setRenderingCanvas ] = useState<IRoomRenderingCanvas>(null);
    const elementRef = useRef<HTMLDivElement>();

    const onClick = (event: MouseEvent<HTMLDivElement>) =>
    {
        if(!roomPreviewer) return;

        if(event.shiftKey) roomPreviewer.changeRoomObjectDirection();
        else roomPreviewer.changeRoomObjectState();
    }

    useEffect(() =>
    {
        if(!roomPreviewer) return;

        let activeCanvas = renderingCanvas;

        const initializeCanvas = () =>
        {
            if(activeCanvas || !elementRef.current) return activeCanvas;

            const computed = document.defaultView.getComputedStyle(elementRef.current, null);
            const backgroundColor = computed.backgroundColor;

            // Nitro's converter only accepts opaque rgb(...). A bare room
            // preview intentionally resolves to transparent/rgba, so leave
            // the preview canvas without a backing sprite in that case.
            roomPreviewer.backgroundColor = backgroundColor.startsWith('rgb(')
                ? parseInt(ColorConverter.rgbStringToHex(backgroundColor).replace('#', '0x'), 16)
                : null;

            const width = elementRef.current.parentElement.clientWidth;
            const canvasHeight = fitHeight ? elementRef.current.clientHeight : height;

            roomPreviewer.getRoomCanvas(width, canvasHeight);
            activeCanvas = roomPreviewer.getRenderingCanvas();

            if(!activeCanvas) return null;

            activeCanvas.canvasUpdated = true;
            setRenderingCanvas(activeCanvas);

            return activeCanvas;
        };

        const update = (time: number) =>
        {
            const canvas = activeCanvas || initializeCanvas();

            if(!roomPreviewer || !canvas || !elementRef.current) return;

            roomPreviewer.updatePreviewRoomView();

            if(!canvas.canvasUpdated) return;

            elementRef.current.style.backgroundImage = `url(${ TextureUtils.generateImageUrl(canvas.master) })`;
        }

        initializeCanvas();
        update(-1);

        GetTicker().add(update);

        const resizeObserver = new ResizeObserver(() =>
        {
            if(!roomPreviewer || !elementRef.current) return;

            const canvas = activeCanvas || initializeCanvas();

            if(!canvas) return;

            const width = elementRef.current.parentElement.offsetWidth;
            const canvasHeight = fitHeight ? elementRef.current.offsetHeight : height;

            roomPreviewer.modifyRoomCanvas(width, canvasHeight);
            roomPreviewer.zoomIn();

            // RoomPreviewer normally eases its offset by 10px per update. A
            // resizable preview must settle that offset before drawing or the
            // room appears to slide while the selected furni drifts away.
            for(let iteration = 0; iteration < 64; iteration++)
            {
                const previousX = canvas.screenOffsetX;
                const previousY = canvas.screenOffsetY;

                roomPreviewer.updatePreviewRoomView(true);

                if((canvas.screenOffsetX === previousX) && (canvas.screenOffsetY === previousY)) break;
            }

            update(-1);
        });
        
        resizeObserver.observe(elementRef.current);

        return () =>
        {
            resizeObserver.disconnect();

            GetTicker().remove(update);
        }

    }, [ renderingCanvas, roomPreviewer, elementRef, fitHeight, height ]);

    const preview = <div ref={ elementRef } className="room-preview-image" style={ { height: fitHeight ? '100%' : height } } onClick={ onClick } />;

    if(bare) return preview;

    return (
        <div className="room-preview-container">
            { preview }
            { children }
        </div>
    );
}
