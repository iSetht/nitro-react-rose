import { Dispatch, FC, SetStateAction, useCallback, useEffect, useRef } from 'react';
import { AvatarEditorGridPartItem, CategoryData, CreateLinkEvent, GetConfiguration, IAvatarEditorCategoryModel } from '../../../../api';
import { AvatarEditorXmlPartItemView } from '../AvatarEditorXmlControls';
import { useAvatarEditorGridHeight } from '../useAvatarEditorGridHeight';

export interface AvatarEditorFigureSetViewProps
{
    model: IAvatarEditorCategoryModel;
    category: CategoryData;
    setMaxPaletteCount: Dispatch<SetStateAction<number>>;
}

export const AvatarEditorFigureSetView: FC<AvatarEditorFigureSetViewProps> = props =>
{
    const { model = null, category = null, setMaxPaletteCount = null } = props;
    const elementRef = useRef<HTMLDivElement>(null);

    useAvatarEditorGridHeight(elementRef, category.parts.length, 50, 50);

    const selectPart = useCallback((item: AvatarEditorGridPartItem) =>
    {
        if(item.isGetMore)
        {
            CreateLinkEvent(`catalog/open/${ GetConfiguration<string>('catalog.clothes.page', 'clothing') }`);

            return;
        }

        const index = category.parts.indexOf(item);

        if(index === -1) return;

        if(item.isDisabled)
        {
            CreateLinkEvent('catalog/open/habbo_club');

            return;
        }

        model.selectPart(category.name, index);

        const partItem = category.getCurrentPart();

        setMaxPaletteCount(partItem.maxColorIndex || 1);
    }, [ model, category, setMaxPaletteCount ]);

    useEffect(() =>
    {
        if(!model || !category || !elementRef || !elementRef.current) return;

        elementRef.current.scrollTop = 0;
    }, [ model, category ]);

    return (
        <div ref={ elementRef } className="avatar-editor-xml-grid avatar-editor-xml-parts-grid">
            { (category.parts.length > 0) && category.parts.map((item, index) =>
                <AvatarEditorXmlPartItemView key={ index } item={ item } onSelect={ () => selectPart(item) } />) }
        </div>
    );
}
