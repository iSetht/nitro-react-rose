import { AvatarScaleType, IAvatarFigureContainer } from '@nitrots/nitro-renderer';
import { FC, useEffect, useState } from 'react';
import { AvatarEditorGridColorItem, AvatarEditorGridPartItem } from '../../../api';
import { HabboBitmapView, HabboLayoutDefinition, HabboLayoutView } from '../../../common/habbo';
import { AVATAR_EDITOR_THUMBNAIL_SCALE, AvatarEditorAvatarImageView } from './AvatarEditorAvatarImageView';

const thumbLayout: HabboLayoutDefinition = {
    name: 'avatar_editor_thumb_template',
    width: 50,
    height: 50,
    nodes: [ {
        id: '0', type: 'region', attributes: { x: '0', y: '0', width: '50', height: '50', params: '17', style: '3', name: 'thumb_template', treshold: '0' }, variables: [], children: [
            { id: '0.0', type: 'static_bitmap', attributes: { x: '0', y: '0', width: '50', height: '50', params: '16', style: '3', name: 'hover', tags: 'BG_COLOR' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatarEditorContentView:26', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] },
            { id: '0.1', type: 'bitmap', attributes: { x: '0', y: '0', width: '50', height: '50', params: '16', style: '0', name: 'bitmap', tags: 'BITMAP', width_min: '50', width_max: '50' }, variables: [], children: [] },
            { id: '0.2', type: 'static_bitmap', attributes: { x: '40', y: '40', width: '10', height: '9', params: '16', style: '100', name: 'club_icon', tags: 'CLUB_ICON' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatarEditorContentView:27', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] },
            { id: '0.3', type: 'static_bitmap', attributes: { x: '0', y: '30', width: '17', height: '20', params: '16', style: '100', name: 'sellable_icon', tags: 'SELLABLE_ICON' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatarEditorContentView:28', type: 'String' }, { key: 'pivot_point', value: 'bottom left', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] }
        ]
    } ]
};

const paletteLayout: HabboLayoutDefinition = {
    name: 'avatar_editor_palette_template',
    width: 15,
    height: 23,
    nodes: [ {
        id: '0', type: 'region', attributes: { x: '0', y: '0', width: '15', height: '23', params: '17', style: '1', name: 'palette_template', treshold: '0' }, variables: [], children: [
            { id: '0.0', type: 'bitmap', attributes: { x: '1', y: '0', width: '13', height: '21', params: '16', style: '0', name: 'color', tags: 'COLOR_IMAGE' }, variables: [ { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] },
            { id: '0.1', type: 'static_bitmap', attributes: { x: '1', y: '0', width: '13', height: '21', params: '16', style: '0', name: 'border', tags: 'BORDER' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatarEditorContentView:29', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] },
            { id: '0.2', type: 'static_bitmap', attributes: { x: '3', y: '10', width: '10', height: '9', params: '16', style: '100', name: 'club_icon', tags: 'CLUB_ICON' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatarEditorContentView:30', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] }
        ]
    } ]
};

const wardrobeSlotLayout: HabboLayoutDefinition = {
    name: 'avatar_editor_wardrobe_slot_template',
    width: 56,
    height: 56,
    nodes: [ {
        id: '0', type: 'container', attributes: { x: '0', y: '0', width: '56', height: '56', params: '16', style: '100', name: 'slot_template' }, variables: [], children: [
            { id: '0.0', type: 'border', attributes: { x: '29', y: '3', width: '24', height: '50', params: '16', style: '3', color: '0x0666666', blend: '0.3' }, variables: [], children: [] },
            { id: '0.1', type: 'region', attributes: { x: '3', y: '3', width: '22', height: '26', params: '17', style: '3', name: 'set_button', treshold: '0' }, variables: [], children: [
                { id: '0.1.0', type: 'static_bitmap', attributes: { x: '0', y: '9', width: '22', height: '15', params: '16', style: '5' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatareditorWardrobeView:0', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] }
            ] },
            { id: '0.2', type: 'region', attributes: { x: '2', y: '28', width: '22', height: '26', params: '17', style: '3', name: 'get_button', treshold: '0' }, variables: [], children: [
                { id: '0.2.0', type: 'static_bitmap', attributes: { x: '0', y: '0', width: '22', height: '15', params: '16', style: '4' }, variables: [ { key: 'asset_uri', value: 'clove-export:AvatareditorWardrobeView:1', type: 'String' }, { key: 'pivot_point', value: 'center', type: 'String' }, { key: 'stretched_x', value: 'false', type: 'Boolean' }, { key: 'stretched_y', value: 'false', type: 'Boolean' } ], children: [] }
            ] },
            { id: '0.3', type: 'bitmap', attributes: { x: '30', y: '4', width: '22', height: '48', params: '16', style: '0', name: 'image' }, variables: [], children: [] },
            { id: '0.4', type: 'region', attributes: { x: '29', y: '3', width: '24', height: '50', params: '17', style: '3', name: 'get_figure', treshold: '0' }, variables: [], children: [] }
        ]
    } ]
};

export const AvatarEditorXmlPartItemView: FC<{ item: AvatarEditorGridPartItem; onSelect: () => void }> = ({ item, onSelect }) =>
{
    const [ updateId, setUpdateId ] = useState(0);
    const [ isOver, setIsOver ] = useState(false);

    useEffect(() =>
    {
        item.notify = () => setUpdateId(value => value + 1);

        return () => item.notify = null;
    }, [ item ]);

    return <div className="avatar-editor-xml-thumb" onMouseEnter={ () => setIsOver(true) } onMouseLeave={ () => setIsOver(false) }>
        <HabboLayoutView
            layout={ thumbLayout }
            visibility={ { hover: item.isSelected || isOver, club_icon: item.isHC, sellable_icon: item.isSellable } }
            slots={ { bitmap: item.isClear
                ? <HabboBitmapView className="avatar-editor-xml-bitmap" assetName="avatar_editor_generic_remove_selection" alt="" stretchedX={ false } stretchedY={ false } pivotPoint="center" />
                : item.isGetMore
                    ? <HabboBitmapView className="avatar-editor-xml-bitmap" assetName="camera_zoom_in" alt="" stretchedX={ false } stretchedY={ false } pivotPoint="center" />
                    : item.imageUrl ? <img className="avatar-editor-xml-part-image" src={ item.imageUrl } alt="" /> : null } }
            onAction={ onSelect } />
    </div>;
};

export const AvatarEditorXmlPaletteItemView: FC<{ item: AvatarEditorGridColorItem; onSelect: () => void }> = ({ item, onSelect }) =>
{
    const [ updateId, setUpdateId ] = useState(0);
    const [ isOver, setIsOver ] = useState(false);

    useEffect(() =>
    {
        item.notify = () => setUpdateId(value => value + 1);

        return () => item.notify = null;
    }, [ item ]);

    return <div className="avatar-editor-xml-palette" onMouseEnter={ () => setIsOver(true) } onMouseLeave={ () => setIsOver(false) }>
        <HabboLayoutView
            layout={ paletteLayout }
            slots={ { color: <HabboBitmapView className="avatar-editor-xml-bitmap" assetName="avatar_editor_editor_clr_13x21_2" alt="" stretchedX={ false } stretchedY={ false } tint={ item.partColor.rgb } />,
                border: <HabboBitmapView className="avatar-editor-xml-bitmap" assetName={ item.isSelected || isOver ? 'avatar_editor_editor_clr_13x21_3' : 'avatar_editor_editor_clr_13x21_1' } alt="" stretchedX={ false } stretchedY={ false } /> } }
            visibility={ { club_icon: item.isHC } }
            onAction={ onSelect } />
    </div>;
};

export const AvatarEditorXmlWardrobeSlotView: FC<{
    figureContainer: IAvatarFigureContainer;
    gender: string;
    enabled: boolean;
    onSave: () => void;
    onWear: () => void;
}> = ({ figureContainer, gender, enabled, onSave, onWear }) => <HabboLayoutView
    layout={ wardrobeSlotLayout }
    className="avatar-editor-xml-wardrobe-slot"
    visibility={ { set_button: enabled, get_button: enabled && !!figureContainer, get_figure: enabled && !!figureContainer } }
    slots={ { image: figureContainer
        ? <AvatarEditorAvatarImageView
            figure={ figureContainer.getFigureString() }
            gender={ gender }
            direction={ 4 }
            width={ 22 }
            height={ 48 }
            avatarScale={ AvatarScaleType.LARGE }
            scale={ AVATAR_EDITOR_THUMBNAIL_SCALE }
            smoothing />
        : null } }
    onAction={ name =>
    {
        if(name === 'set_button') onSave();
        if(name === 'get_button' || name === 'get_figure') onWear();
    } } />;
