import { AvatarAction, AvatarExpressionEnum, RoomControllerLevel, RoomObjectCategory, RoomUnitDropHandItemComposer } from '@nitrots/nitro-renderer';
import { Dispatch, FC, ReactNode, SetStateAction, useState } from 'react';
import { AvatarInfoUser, CreateLinkEvent, DispatchUiEvent, GetCanStandUp, GetCanUseExpression, GetOwnPosture, GetUserProfile, HasHabboClub, HasHabboVip, IsRidingHorse, PostureTypeEnum, SendMessageComposer } from '../../../../../api';
import { HabboBitmapView } from '../../../../../common/habbo';
import { HelpNameChangeEvent } from '../../../../../events';
import { useRoom } from '../../../../../hooks';
import { ContextMenuWidgetView } from '../layouts/ContextMenuWidgetView';
import { XmlContextMenuView, xmlMenuListHeight, xmlMenuVisibility } from './XmlContextMenuView';

interface AvatarInfoWidgetOwnAvatarViewProps
{
    avatarInfo: AvatarInfoUser;
    isDancing: boolean;
    setIsDecorating: Dispatch<SetStateAction<boolean>>;
    onClose: () => void;
}

const MODE_NORMAL = 0;
const MODE_CLUB_DANCES = 1;
const MODE_EXPRESSIONS = 3;
const MODE_SIGNS = 4;
const ACTIONS = [ 'change_name', 'decorate', 'change_looks', 'sit', 'stand', 'wave', 'blow', '67', 'jump', 'laugh', 'idle', 'expressions', 'dance_menu', 'dance', 'dance_stop', 'dance_1', 'dance_2', 'dance_3', 'dance_4', 'signs_grid', 'signs', 'back', 'handitem', 'effects', 'more', 'wired_inspect' ] as const;
const SIGN_ASSETS = [ 'sign_icon_heart', 'sign_icon_skull', 'sign_icon_13', 'sign_icon_14', 'sign_icon_15', 'sign_icon_16', 'sign_icon_17' ] as const;

export const AvatarInfoWidgetOwnAvatarView: FC<AvatarInfoWidgetOwnAvatarViewProps> = props =>
{
    const { avatarInfo = null, isDancing = false, setIsDecorating = null, onClose = null } = props;
    const [ mode, setMode ] = useState((isDancing && HasHabboClub()) ? MODE_CLUB_DANCES : MODE_NORMAL);
    const { roomSession = null } = useRoom();
    const isRidingHorse = IsRidingHorse();
    const processAction = (name: string) =>
    {
        let hideMenu = true;

        if(name.startsWith('sign_')) roomSession.sendSignMessage(parseInt(name.split('_')[1]));
        else switch(name)
        {
            case 'profile_link': GetUserProfile(avatarInfo.webID); break;
            case 'decorate': setIsDecorating(true); break;
            case 'change_name': DispatchUiEvent(new HelpNameChangeEvent(HelpNameChangeEvent.INIT)); break;
            case 'change_looks': CreateLinkEvent('avatar-editor/show'); break;
            case 'expressions': hideMenu = false; setMode(MODE_EXPRESSIONS); break;
            case 'sit': roomSession.sendPostureMessage(PostureTypeEnum.POSTURE_SIT); break;
            case 'stand': roomSession.sendPostureMessage(PostureTypeEnum.POSTURE_STAND); break;
            case 'wave': roomSession.sendExpressionMessage(AvatarExpressionEnum.WAVE.ordinal); break;
            case 'blow': roomSession.sendExpressionMessage(AvatarExpressionEnum.BLOW.ordinal); break;
            case 'laugh': roomSession.sendExpressionMessage(AvatarExpressionEnum.LAUGH.ordinal); break;
            case 'idle': roomSession.sendExpressionMessage(AvatarExpressionEnum.IDLE.ordinal); break;
            case 'dance_menu': hideMenu = false; setMode(MODE_CLUB_DANCES); break;
            case 'dance': roomSession.sendDanceMessage(1); break;
            case 'dance_stop': roomSession.sendDanceMessage(0); break;
            case 'dance_1': case 'dance_2': case 'dance_3': case 'dance_4': roomSession.sendDanceMessage(parseInt(name.slice(-1))); break;
            case 'signs': hideMenu = false; setMode(MODE_SIGNS); break;
            case 'back': hideMenu = false; setMode(MODE_NORMAL); break;
            case 'handitem': SendMessageComposer(new RoomUnitDropHandItemComposer()); break;
            default: hideMenu = false;
        }

        if(hideMenu) onClose();
    };
    let visible: string[] = [];

    if(mode === MODE_NORMAL)
    {
        visible = [
            ...(avatarInfo.allowNameChange ? [ 'change_name' ] : []),
            ...((avatarInfo.amIOwner || avatarInfo.amIAnyRoomController || avatarInfo.roomControllerLevel > RoomControllerLevel.GUEST) ? [ 'decorate' ] : []),
            'change_looks',
            ...(HasHabboClub() && !isRidingHorse ? [ 'dance_menu' ] : !isRidingHorse ? [ isDancing ? 'dance_stop' : 'dance' ] : []),
            'expressions', 'signs',
            ...(avatarInfo.carryItem > 0 ? [ 'handitem' ] : [])
        ];
    }
    else if(mode === MODE_CLUB_DANCES) visible = [ ...(isDancing ? [ 'dance_stop' ] : []), 'dance_1', 'dance_2', 'dance_3', 'dance_4', 'back' ];
    else if(mode === MODE_EXPRESSIONS) visible = [
        ...(GetOwnPosture() === AvatarAction.POSTURE_STAND ? [ 'sit' ] : []),
        ...(GetCanStandUp() ? [ 'stand' ] : []),
        ...(GetCanUseExpression() ? [ 'wave', 'laugh', 'blow' ] : []),
        'idle', 'back'
    ];
    else if(mode === MODE_SIGNS) visible = [ 'signs_grid', 'back' ];

    const slots = SIGN_ASSETS.reduce<Partial<Record<string, ReactNode>>>((result, assetName) =>
    {
        result[assetName] = <HabboBitmapView className="habbo-layout-static-bitmap" assetName={ assetName } alt="" stretchedX={ false } stretchedY={ false } pivotPoint="center" />;
        return result;
    }, {});
    const rowHeights = visible.map(name => name === 'signs_grid' ? 152 : 26);

    return <XmlContextMenuView
        objectId={ avatarInfo.roomIndex }
        category={ RoomObjectCategory.UNIT }
        userType={ avatarInfo.userType }
        width={ 115 }
        listHeight={ xmlMenuListHeight(...rowHeights) }
        layout={ ContextMenuWidgetView }
        visibility={ xmlMenuVisibility(ACTIONS, visible) }
        captions={ { name: avatarInfo.name } }
        slots={ slots }
        enabled={ { laugh: HasHabboVip(), blow: HasHabboVip() } }
        onAction={ processAction }
        onClose={ onClose } />;
};
