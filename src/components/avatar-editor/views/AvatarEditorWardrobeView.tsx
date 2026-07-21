import { IAvatarFigureContainer, SaveWardrobeOutfitMessageComposer } from '@nitrots/nitro-renderer';
import { Dispatch, FC, SetStateAction, useCallback, useMemo } from 'react';
import { FigureData, GetAvatarRenderManager, HasHabboClub, HasHabboVip, SendMessageComposer } from '../../../api';
import { AvatareditorWardrobeView } from '../layouts/AvatareditorWardrobeView';
import { AvatarEditorXmlWardrobeSlotView } from './AvatarEditorXmlControls';

export interface AvatarEditorWardrobeViewProps
{
    figureData: FigureData;
    savedFigures: [ IAvatarFigureContainer, string ][];
    setSavedFigures: Dispatch<SetStateAction<[ IAvatarFigureContainer, string][]>>;
    loadAvatarInEditor: (figure: string, gender: string, reset?: boolean) => void;
}

export const AvatarEditorWardrobeView: FC<AvatarEditorWardrobeViewProps> = props =>
{
    const { figureData = null, savedFigures = [], setSavedFigures = null, loadAvatarInEditor = null } = props;

    const wearFigureAtIndex = useCallback((index: number) =>
    {
        if((index >= savedFigures.length) || (index < 0)) return;

        const [ figure, gender ] = savedFigures[index];

        if(!figure) return;

        loadAvatarInEditor(figure.getFigureString(), gender);
    }, [ savedFigures, loadAvatarInEditor ]);

    const saveFigureAtWardrobeIndex = useCallback((index: number) =>
    {
        if(!figureData || (index >= savedFigures.length) || (index < 0)) return;

        const newFigures = [ ...savedFigures ];
        const figure = figureData.getFigureString();
        const gender = figureData.gender;

        newFigures[index] = [ GetAvatarRenderManager().createFigureContainer(figure), gender ];

        setSavedFigures(newFigures);
        SendMessageComposer(new SaveWardrobeOutfitMessageComposer((index + 1), figure, gender));
    }, [ figureData, savedFigures, setSavedFigures ]);

    const columns = useMemo(() =>
    {
        const columnCount = Math.ceil(savedFigures.length / 7);

        return Array.from({ length: columnCount }, (_, columnIndex) => <div key={ columnIndex } className="avatar-editor-xml-wardrobe-column">
            { savedFigures.slice(columnIndex * 7, (columnIndex + 1) * 7).map(([ figureContainer, gender ], rowIndex) =>
            {
                const index = (columnIndex * 7) + rowIndex;
                const slotId = index + 1;
                const enabled = slotId <= 5 ? HasHabboClub() : HasHabboVip();

                return <AvatarEditorXmlWardrobeSlotView
                    key={ slotId }
                    figureContainer={ figureContainer }
                    gender={ gender }
                    enabled={ enabled }
                    onSave={ () => saveFigureAtWardrobeIndex(index) }
                    onWear={ () => wearFigureAtIndex(index) } />;
            }) }
        </div>);
    }, [ savedFigures, saveFigureAtWardrobeIndex, wearFigureAtIndex ]);

    return <AvatareditorWardrobeView
        className="avatar-editor-xml-wardrobe"
        slots={ { slots_columns_list: <div className="avatar-editor-xml-wardrobe-columns">{ columns }</div> } }
        visibility={ { slots_column_template: false, slot_template: false, another_column: false } } />;
};
