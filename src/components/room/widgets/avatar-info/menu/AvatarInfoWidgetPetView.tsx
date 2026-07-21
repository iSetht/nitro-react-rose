import { PetRespectComposer, PetType, RoomControllerLevel, RoomObjectCategory, RoomObjectType, RoomObjectVariable, RoomUnitGiveHandItemPetComposer } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { AvatarInfoPet, GetOwnRoomObject, GetSessionDataManager, LocalizeText, SendMessageComposer } from '../../../../../api';
import { useRoom, useSessionInfo } from '../../../../../hooks';
import { ContextMenuWidgetView as PetMenuLayout } from '../layouts/ContextMenuWidgetViewPetMenu';
import { XmlContextMenuView, xmlMenuListHeight, xmlMenuVisibility } from './XmlContextMenuView';

interface AvatarInfoWidgetPetViewProps
{
    avatarInfo: AvatarInfoPet;
    onClose: () => void;
}

const MODE_NORMAL = 0;
const MODE_SADDLED_UP = 1;
const MODE_RIDING = 2;
const MODE_MONSTER_PLANT = 3;
const ACTIONS = [ 'respect', 'treat', 'pass_handitem', 'pick_up', 'mount', 'dismount', 'more', 'wired_inspect' ] as const;

export const AvatarInfoWidgetPetView: FC<AvatarInfoWidgetPetViewProps> = props =>
{
    const { avatarInfo = null, onClose = null } = props;
    const [ mode, setMode ] = useState(MODE_NORMAL);
    const { roomSession = null } = useRoom();
    const { petRespectRemaining = 0, respectPet = null } = useSessionInfo();
    const canPickUp = roomSession.isRoomOwner || roomSession.controllerLevel >= RoomControllerLevel.GUEST || GetSessionDataManager().isModerator;
    const canGiveHandItem = useMemo(() =>
    {
        const carryId = GetOwnRoomObject()?.model.getValue<number>(RoomObjectVariable.FIGURE_CARRY_OBJECT) || 0;
        return carryId > 0 && carryId < 999999;
    }, []);
    const processAction = (name: string) =>
    {
        let hideMenu = true;
        switch(name)
        {
            case 'respect': respectPet(avatarInfo.id); if(petRespectRemaining > 1) hideMenu = false; break;
            case 'treat': SendMessageComposer(new PetRespectComposer(avatarInfo.id)); break;
            case 'pass_handitem': SendMessageComposer(new RoomUnitGiveHandItemPetComposer(avatarInfo.id)); break;
            case 'pick_up': roomSession.pickupPet(avatarInfo.id); break;
            case 'mount': roomSession.mountPet(avatarInfo.id); break;
            case 'dismount': roomSession.dismountPet(avatarInfo.id); break;
            default: hideMenu = false;
        }
        if(hideMenu) onClose();
    };

    useEffect(() =>
    {
        if(avatarInfo.petType === PetType.MONSTERPLANT) setMode(MODE_MONSTER_PLANT);
        else if(avatarInfo.saddle && !avatarInfo.rider) setMode(MODE_SADDLED_UP);
        else if(avatarInfo.rider) setMode(MODE_RIDING);
        else setMode(MODE_NORMAL);
    }, [ avatarInfo ]);

    let visible: string[] = [];
    if(mode === MODE_NORMAL && petRespectRemaining > 0) visible.push('respect');
    if(mode === MODE_SADDLED_UP) visible.push(...(avatarInfo.publiclyRideable ? [ 'mount' ] : []), ...(petRespectRemaining > 0 ? [ 'respect' ] : []));
    if(mode === MODE_RIDING) visible.push('dismount', ...(petRespectRemaining > 0 ? [ 'respect' ] : []));
    if(mode === MODE_MONSTER_PLANT && !avatarInfo.dead) visible.push('treat');
    if(canPickUp) visible.push('pick_up');
    if(canGiveHandItem) visible.push('pass_handitem');

    return <XmlContextMenuView
        objectId={ avatarInfo.roomIndex }
        category={ RoomObjectCategory.UNIT }
        userType={ RoomObjectType.PET }
        width={ 115 }
        listHeight={ xmlMenuListHeight(...visible.map(() => 26)) }
        layout={ PetMenuLayout }
        visibility={ xmlMenuVisibility(ACTIONS, visible) }
        captions={ { name: avatarInfo.name, respect: LocalizeText('infostand.button.petrespect', [ 'count' ], [ petRespectRemaining.toString() ]) } }
        enabled={ { treat: avatarInfo.energy / avatarInfo.maximumEnergy < .98 } }
        onAction={ processAction }
        onClose={ onClose } />;
};
