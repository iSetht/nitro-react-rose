import { FC } from 'react';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { ColorChooserCellView } from '../../layouts/ColorChooserCellView';
import { ColourGridWidgetView } from '../../layouts/ColourGridWidgetView';

interface CatalogColourGridViewProps
{
    colours: number[];
    selectedIndex: number;
    width: number;
    height: number;
    onSelect: (index: number) => void;
}

export const CatalogColourGridView: FC<CatalogColourGridViewProps> = ({ colours, selectedIndex, width, height, onSelect }) =>
    <HabboLayoutRuntimeProvider controller={ { rootSize: { width, height }} }>
        <ColourGridWidgetView slots={ {
            colourGrid: <div className="catalog-ubuntu-colour-cells">
                { colours.map((colour, index) => <HabboLayoutRuntimeProvider key={ `${ colour }-${ index }` } controller={ { rootSize: { width: 27, height: 22 }} }>
                    <ColorChooserCellView
                        className="catalog-ubuntu-colour-cell"
                        slots={ {
                            border: <HabboBitmapView assetName="ctlg_clr_27x22_1" alt="" stretchedX={ false } stretchedY={ false } />,
                            color: <HabboBitmapView assetName="ctlg_clr_27x22_2" alt="" stretchedX={ false } stretchedY={ false } tint={ colour } />,
                            chosen: <HabboBitmapView assetName="ctlg_clr_27x22_3" alt="" stretchedX={ false } stretchedY={ false } />
                        } }
                        visibility={ { chosen: selectedIndex === index } }
                        onAction={ () => onSelect(index) }
                    />
                </HabboLayoutRuntimeProvider>) }
            </div>
        } } />
    </HabboLayoutRuntimeProvider>;
