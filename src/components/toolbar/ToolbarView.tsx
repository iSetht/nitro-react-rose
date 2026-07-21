import { Dispose, DropBounce, EaseOut, JumpBy, Motions, NitroToolbarAnimateIconEvent, Queue, Wait } from '@nitrots/nitro-renderer';
import { FC, useCallback, useState } from 'react';
import { useRoomEngineEvent } from '../../hooks';
import { ToolbarBottomBarView } from './views/ToolbarBottomBarView';

export const ToolbarView: FC<{ isInRoom: boolean }> = ({ isInRoom }) =>
{
    const [ toolbarAreaWidth, setToolbarAreaWidth ] = useState(0);
    const updateToolbarAreaWidth = useCallback((width: number) => setToolbarAreaWidth(width), []);

    useRoomEngineEvent<NitroToolbarAnimateIconEvent>(NitroToolbarAnimateIconEvent.ANIMATE_ICON, event =>
    {
        const animationIconToToolbar = (image: HTMLImageElement, x: number, y: number) =>
        {
            const target = document.querySelector<HTMLElement>('[data-habbo-node-name="INVENTORY"]');

            if(!target) return;

            image.className = 'toolbar-icon-animation';
            image.style.visibility = 'visible';
            image.style.left = `${ x }px`;
            image.style.top = `${ y }px`;
            document.body.append(image);

            const targetBounds = target.getBoundingClientRect();
            const imageBounds = image.getBoundingClientRect();
            const left = imageBounds.x - targetBounds.x;
            const top = imageBounds.y - targetBounds.y;
            const distance = Math.sqrt((left * left) + (top * top));
            const wait = 500 - Math.abs((((1 / distance) * 100) * 500) * .5);
            const motionName = 'ToolbarBouncing[icon-inventory]';

            if(!Motions.getMotionByTag(motionName)) Motions.runMotion(new Queue(new Wait(wait + 8), new DropBounce(target, 400, 12))).tag = motionName;

            Motions.runMotion(new Queue(new EaseOut(new JumpBy(image, wait, (targetBounds.x - imageBounds.x) + 20, targetBounds.y - imageBounds.y, 100, 1), 1), new Dispose(image)));
        };

        animationIconToToolbar(event.image, event.x, event.y);
    });

    return <div className="nitro-toolbar">
        <ToolbarBottomBarView isInRoom={ isInRoom } onAreaWidthChange={ updateToolbarAreaWidth } />
        <div id="toolbar-chat-input-container" className="toolbar-chat-input" />
        <div id="toolbar-friend-bar-container" className="toolbar-friend-bar d-none d-lg-block" style={ { left: toolbarAreaWidth } } />
    </div>;
};
