import { AvatarScaleType } from '@nitrots/nitro-renderer';
import { FC } from 'react';
import { ThumbnailView } from '../layouts/ThumbnailView';
import { AVATAR_EDITOR_THUMBNAIL_SCALE, AvatarEditorAvatarImageView } from './AvatarEditorAvatarImageView';

export const AvatarEditorHotLooksView: FC<{
    figures: string[];
    gender: string;
    onSelect: (figure: string) => void;
}> = ({ figures, gender, onSelect }) => <div className="avatar-editor-hotlooks-grid">
    { figures.map((figure, index) => <ThumbnailView
        key={ `${ gender }-${ index }-${ figure }` }
        className="avatar-editor-hotlook"
        slots={ { bitmap: <AvatarEditorAvatarImageView
            figure={ figure }
            gender={ gender }
            direction={ 4 }
            width={ 35 }
            height={ 60 }
            avatarScale={ AvatarScaleType.LARGE }
            scale={ AVATAR_EDITOR_THUMBNAIL_SCALE }
            smoothing
            verticalAlign="bottom" /> } }
        visibility={ { outfit_gradient: false } }
        onAction={ () => onSelect(figure) } />) }
</div>;
