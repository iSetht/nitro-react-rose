import { IRoomUserData, PetTrainingMessageParser, PetTrainingPanelMessageEvent } from '@nitrots/nitro-renderer';
import { FC, useEffect, useState } from 'react';
import { AvatarInfoPet, GetConfiguration, LocalizeText } from '../../../../api';
import { DraggableWindow, DraggableWindowPosition, LayoutPetImageView } from '../../../../common';
import { HabboBitmapView, HabboLayoutRuntimeProvider, HabboSkinState, resolveWindowType, SkinRegistryView } from '../../../../common/habbo';
import { useMessageEvent, useRoom, useSessionInfo } from '../../../../hooks';
import { TruffleTextView } from '../../../../truffle';
import { PetCommandsView } from './PetCommandsView';

interface AvatarInfoPetTrainingPanelViewProps { avatarInfo?: AvatarInfoPet; }

const PetCommandButton: FC<{ caption: string; disabled: boolean; onClick: () => void }> = ({ caption, disabled, onClick }) =>
{
    const [ state, setState ] = useState<HabboSkinState>('default');
    const skin = resolveWindowType('button', '3');
    const renderedState = disabled ? 'disabled' : state;

    return <button type="button" className="pet-command-xml-button" disabled={ disabled } onMouseEnter={ () => !disabled && setState('hovering') }
        onMouseLeave={ () => setState('default') } onMouseDown={ () => !disabled && setState('pressed') } onMouseUp={ () => !disabled && setState('hovering') } onClick={ onClick }>
        { skin && <SkinRegistryView registryId={ skin.registryId } layout={ skin.layout } state={ renderedState } /> }
        <span><TruffleTextView format="button_shiny_regular" text={ caption } /></span>
    </button>;
}

const lowerThreshold = (level: number, thresholds: number[]) => (thresholds || []).reduce((value, threshold) => threshold <= level ? threshold : value, 0);
const upperThreshold = (level: number, thresholds: number[]) =>
{
    const lower = lowerThreshold(level, thresholds);
    const index = (thresholds || []).indexOf(lower);

    return index >= 0 && index < thresholds.length - 1 ? thresholds[index + 1] : lower;
};

export const AvatarInfoPetTrainingPanelView: FC<AvatarInfoPetTrainingPanelViewProps> = ({ avatarInfo = null }) =>
{
    const [ petData, setPetData ] = useState<IRoomUserData>(null);
    const [ training, setTraining ] = useState<PetTrainingMessageParser>(null);
    const [ buttonsDisabled, setButtonsDisabled ] = useState(false);
    const { chatStyleId = 0 } = useSessionInfo();
    const { roomSession = null } = useRoom();

    useMessageEvent<PetTrainingPanelMessageEvent>(PetTrainingPanelMessageEvent, event =>
    {
        const parser = event.getParser();
        const pet = parser ? roomSession?.userDataManager.getPetData(parser.petId) : null;

        if(!parser || !pet) return;
        setPetData(pet);
        setTraining(parser);
        setButtonsDisabled(false);
    });

    useEffect(() => () => setButtonsDisabled(false), []);

    if(!petData || !training) return null;

    const enhancementsEnabled = GetConfiguration<boolean>('pet.enhancements.enabled', false);
    const showSkill = enhancementsEnabled && avatarInfo?.id === training.petId && avatarInfo.petType === 15;
    const lower = showSkill ? lowerThreshold(avatarInfo.level, avatarInfo.skillTresholds) : 0;
    const upper = showSkill ? upperThreshold(avatarInfo.level, avatarInfo.skillTresholds) : 1;
    const progress = showSkill ? (avatarInfo.level - lower) + (avatarInfo.experience / Math.max(1, avatarInfo.levelExperienceGoal)) : 0;
    const maximum = Math.max(1, upper - lower);
    const commandsHeight = Math.ceil(training.commands.length / 2) * 25;
    const frameHeight = commandsHeight + (enhancementsEnabled ? 180 : 160);
    const runCommand = (command: number) =>
    {
        if(buttonsDisabled || !training.enabledCommands.includes(command)) return;

        roomSession?.sendChatMessage(`${ petData.name } ${ LocalizeText(`pet.command.${ command }`) }`, chatStyleId);
        setButtonsDisabled(true);
        window.setTimeout(() => setButtonsDisabled(false), 1100);
    };

    return <DraggableWindow uniqueKey="pet-commands" handleSelector=".habbo-layout-frame-caption" windowPosition={ DraggableWindowPosition.NOTHING } dragStyle={ { top: 70, left: 100 } }>
        <HabboLayoutRuntimeProvider controller={ {
            rootSize: { width: 195, height: frameHeight },
            geometryOverrides: { '0': { x: 0, y: 0, height: frameHeight }, commands_container: { height: commandsHeight }}
        } }>
            <PetCommandsView className="nitro-pet-commands-layout"
                slots={ {
                    avatar_image: <div className="pet-commands-xml-avatar"><LayoutPetImageView figure={ petData.figure } posture="std" direction={ 2 } /></div>,
                    commands_container: <div className="pet-commands-xml-grid">{ training.commands.map(command =>
                        <PetCommandButton key={ command } caption={ LocalizeText(`pet.command.${ command }`) } disabled={ buttonsDisabled || !training.enabledCommands.includes(command) } onClick={ () => runCommand(command) } />) }</div>,
                    status_skill_icon: <HabboBitmapView assetName="icon_pet_skill" alt="" stretchedX={ false } stretchedY={ false } pivotPoint="center" />,
                    status_skill_bitmap: <div className="pet-command-skill-bar"><div style={ { width: `${ Math.max(0, Math.min(1, progress / maximum)) * 100 }%` } } /></div>
                } }
                captions={ {
                    pet_name: petData.name,
                    status_skill_value_text: `${ Math.floor(progress * 100) }/${ maximum * 100 }`,
                    status_skill_text: LocalizeText(`infostand.pet.text.skill.next.${ avatarInfo?.petType || 15 }`)
                } }
                visibility={ { pet_command_template: false, status_skill_container: showSkill, status_skill_text: showSkill } }
                onClose={ () =>
                {
                    setTraining(null); setPetData(null);
                } } />
        </HabboLayoutRuntimeProvider>
    </DraggableWindow>;
}
