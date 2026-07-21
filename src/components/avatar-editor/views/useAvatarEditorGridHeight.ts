import { RefObject, useLayoutEffect } from 'react';

export const useAvatarEditorGridHeight = (elementRef: RefObject<HTMLDivElement>, itemCount: number, itemWidth: number, rowHeight: number, columnGap = 0, rowGap = 0) =>
{
    useLayoutEffect(() =>
    {
        const element = elementRef.current;

        if(!element) return;

        const update = () =>
        {
            const availableWidth = element.clientWidth;

            if(availableWidth <= 0) return;

            const columns = Math.max(1, Math.floor((availableWidth + columnGap) / (itemWidth + columnGap)));
            const rows = Math.ceil(itemCount / columns);
            const height = rows > 0 ? (rows * rowHeight) + ((rows - 1) * rowGap) : 0;
            const nextHeight = `${ height }px`;

            if(element.style.height !== nextHeight) element.style.height = nextHeight;
        };
        const observer = new ResizeObserver(update);

        observer.observe(element);
        if(element.parentElement) observer.observe(element.parentElement);
        update();

        return () => observer.disconnect();
    }, [ columnGap, elementRef, itemCount, itemWidth, rowGap, rowHeight ]);
};
