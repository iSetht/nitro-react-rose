import { CategoryBaseModel } from './CategoryBaseModel';
import { CategoryData } from './CategoryData';
import { FigureData } from './FigureData';

export class MiscModel extends CategoryBaseModel
{
    public init(): void
    {
        super.init();

        this.addCategory(FigureData.PETS);
        this.addCategory(FigureData.MISC);

        if(!this._categories.get(FigureData.PETS)) this._categories.set(FigureData.PETS, new CategoryData(FigureData.PETS, [], []));
        if(!this._categories.get(FigureData.MISC)) this._categories.set(FigureData.MISC, new CategoryData(FigureData.MISC, [], []));

        this._isInitalized = true;
    }

    public get name(): string
    {
        return 'misc';
    }
}
