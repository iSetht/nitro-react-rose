import { FC, useCallback, useEffect, useRef } from 'react';
import { AvatarEditorGridColorItem, CategoryData, CreateLinkEvent, IAvatarEditorCategoryModel } from '../../../../api';
import { AvatarEditorXmlPaletteItemView } from '../AvatarEditorXmlControls';
import { useAvatarEditorGridHeight } from '../useAvatarEditorGridHeight';

export interface AvatarEditorPaletteSetViewProps
{
    model: IAvatarEditorCategoryModel;
    category: CategoryData;
    paletteSet: AvatarEditorGridColorItem[];
    paletteIndex: number;
}

export const AvatarEditorPaletteSetView: FC<AvatarEditorPaletteSetViewProps> = props =>
{
    const { model = null, category = null, paletteSet = [], paletteIndex = -1 } = props;
    const elementRef = useRef<HTMLDivElement>(null);

    useAvatarEditorGridHeight(elementRef, paletteSet.length, 15, 23);

    const selectColor = useCallback((item: AvatarEditorGridColorItem) =>
    {
        const index = paletteSet.indexOf(item);

        if(index === -1) return;

        if(item.isDisabled)
        {
            CreateLinkEvent('catalog/open/habbo_club');

            return;
        }

        model.selectColor(category.name, index, paletteIndex);
    }, [ model, category, paletteSet, paletteIndex ]);

    useEffect(() =>
    {
        if(!model || !category || !elementRef || !elementRef.current) return;

        elementRef.current.scrollTop = 0;
    }, [ model, category ]);

    return (
        <div ref={ elementRef } className="avatar-editor-xml-grid avatar-editor-xml-palette-grid">
            { (paletteSet.length > 0) && paletteSet.map((item, index) =>
                <AvatarEditorXmlPaletteItemView key={ index } item={ item } onSelect={ () => selectColor(item) } />) }
        </div>
    );
}
