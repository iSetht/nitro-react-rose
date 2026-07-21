import { PetRespectComposer, PetType, RoomObjectCategory, RoomObjectType, RoomObjectVariable, RoomUnitGiveHandItemPetComposer } from '@nitrots/nitro-renderer';
import { FC, useEffect, useMemo, useState } from 'react';
import { AvatarInfoPet, CreateLinkEvent, GetConfiguration, GetOwnRoomObject, LocalizeText, SendMessageComposer } from '../../../../../api';
import { useRoom, useSessionInfo } from '../../../../../hooks';
import { ContextMenuWidgetView as OwnPetMenuLayout } from '../layouts/ContextMenuWidgetViewOwnPet';
import { XmlContextMenuView, xmlMenuListHeight, xmlMenuVisibility } from './XmlContextMenuView';

interface AvatarInfoWidgetOwnPetViewProps
{
    avatarInfo: AvatarInfoPet;
    onClose: () => void;
}

const MODE_NORMAL = 0;
const MODE_SADDLED_UP = 1;
const MODE_RIDING = 2;
const MODE_MONSTER_PLANT = 3;
const ACTIONS = [ 'breed', 'buy_saddle', 'compost', 'dismount', 'give_light', 'give_water', 'harvest', 'more', 'mount', 'pass_handitem', 'pick_up', 'respect', 'revive', 'saddle_off', 'toggle_breeding_permission', 'toggle_riding_permission', 'train', 'treat', 'wired_inspect' ] as const;

export const AvatarInfoWidgetOwnPetView: FC<AvatarInfoWidgetOwnPetViewProps> = props =>
{
    const { avatarInfo = null, onClose = null } = props;
    const [ mode, setMode ] = useState(MODE_NORMAL);
    const { roomSession = null } = useRoom();
    const { petRespectRemaining = 0, respectPet = null } = useSessionInfo();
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
            case 'train': roomSession.requestPetCommands(avatarInfo.id); break;
            case 'pick_up': roomSession.pickupPet(avatarInfo.id); break;
            case 'mount': roomSession.mountPet(avatarInfo.id); break;
            case 'toggle_riding_permission': roomSession.togglePetRiding(avatarInfo.id); break;
            case 'toggle_breeding_permission': roomSession.togglePetBreeding(avatarInfo.id); break;
            case 'dismount': roomSession.dismountPet(avatarInfo.id); break;
            case 'saddle_off': roomSession.removePetSaddle(avatarInfo.id); break;
            case 'harvest': roomSession.harvestPet(avatarInfo.id); break;
            case 'compost': roomSession.compostPlant(avatarInfo.id); break;
            case 'buy_saddle': CreateLinkEvent('catalog/open/' + GetConfiguration('catalog.links')['pets.buy_saddle']); break;
            case 'breed': case 'revive': break;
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
    if(mode === MODE_NORMAL) visible = [ ...(petRespectRemaining > 0 ? [ 'respect' ] : []), 'train', 'pick_up', ...(avatarInfo.petType === PetType.HORSE ? [ 'buy_saddle' ] : []), ...([ PetType.BEAR, PetType.TERRIER, PetType.CAT, PetType.DOG, PetType.PIG ].includes(avatarInfo.petType) ? [ 'breed' ] : []) ];
    else if(mode === MODE_SADDLED_UP) visible = [ 'mount', 'toggle_riding_permission', ...(petRespectRemaining > 0 ? [ 'respect' ] : []), 'train', 'pick_up', 'saddle_off' ];
    else if(mode === MODE_RIDING) visible = [ 'dismount', ...(petRespectRemaining > 0 ? [ 'respect' ] : []) ];
    else if(mode === MODE_MONSTER_PLANT) visible = [ 'pick_up', ...(avatarInfo.dead ? [ 'revive' ] : []), ...(avatarInfo.dead && roomSession.isRoomOwner ? [ 'compost' ] : []), ...(!avatarInfo.dead ? [ 'treat' ] : []), ...(!avatarInfo.dead && avatarInfo.level === avatarInfo.maximumLevel && avatarInfo.breedable ? [ 'toggle_breeding_permission', 'breed' ] : []) ];
    if(canGiveHandItem) visible.push('pass_handitem');

    return <XmlContextMenuView
        objectId={ avatarInfo.roomIndex }
        category={ RoomObjectCategory.UNIT }
        userType={ RoomObjectType.PET }
        width={ 115 }
        listHeight={ xmlMenuListHeight(...visible.map(name => name === 'toggle_riding_permission' || name === 'toggle_breeding_permission' ? 40 : 26)) }
        layout={ OwnPetMenuLayout }
        visibility={ xmlMenuVisibility(ACTIONS, visible) }
        captions={ { name: avatarInfo.name, respect: LocalizeText('infostand.button.petrespect', [ 'count' ], [ petRespectRemaining.toString() ]) } }
        enabled={ { treat: avatarInfo.energy / avatarInfo.maximumEnergy < .98 } }
        selected={ { toggle_riding_permission_checkbox: !!avatarInfo.publiclyRideable, toggle_breeding_permission_checkbox: !!avatarInfo.publiclyBreedable } }
        onAction={ processAction }
        onClose={ onClose } />;
};
