import { FC } from 'react';
import { AvatarInfoName, GetSessionDataManager, MessengerFriend } from '../../../../../api';
import { HabboBitmapView } from '../../../../../common/habbo';
import { useFriends } from '../../../../../hooks';
import { ContextMenuView } from '../../context-menu/ContextMenuView';
import { AvatarinfoView } from '../layouts/AvatarinfoView';

interface AvatarInfoWidgetNameViewProps
{
    nameInfo: AvatarInfoName;
    onClose: () => void;
}

const relationshipAsset = (status: number) =>
{
    switch(status)
    {
        case MessengerFriend.RELATIONSHIP_HEART: return 'relationship_status_heart';
        case MessengerFriend.RELATIONSHIP_SMILE: return 'relationship_status_smile';
        case MessengerFriend.RELATIONSHIP_BOBBA: return 'relationship_status_bobba';
        default: return 'relationship_status_none';
    }
};

export const AvatarInfoWidgetNameView: FC<AvatarInfoWidgetNameViewProps> = props =>
{
    const { nameInfo = null, onClose = null } = props;
    const { friends = [] } = useFriends();
    const relationshipStatus = friends.find(friend => friend.id === nameInfo.id)?.relationshipStatus ?? MessengerFriend.RELATIONSHIP_NONE;
    const assetName = relationshipAsset(relationshipStatus);

    return <ContextMenuView objectId={ nameInfo.roomIndex } category={ nameInfo.category } userType={ nameInfo.userType } fades={ nameInfo.id !== GetSessionDataManager().userId } fadeDelay={ 8000 } classNames={ [ 'xml-context-menu' ] } onClose={ onClose }>
        <AvatarinfoView
            className="avatar-menu-xml-layout avatar-name-xml-layout"
            visibility={ { change_name_container: false } }
            captions={ { name: nameInfo.name } }
            slots={ { relationship_status: <HabboBitmapView className="habbo-layout-static-bitmap" assetName={ assetName } alt="" stretchedX={ false } stretchedY={ false } /> } } />
    </ContextMenuView>;
};
