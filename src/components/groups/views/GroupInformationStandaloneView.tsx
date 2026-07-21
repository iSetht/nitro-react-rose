import { GroupInformationEvent, GroupInformationParser, HabboGroupDeactivatedMessageEvent } from '@nitrots/nitro-renderer';
import { FC, useState } from 'react';
import { DraggableWindow } from '../../../common';
import { useMessageEvent } from '../../../hooks';
import { UserProfileGroupDetailsView } from '../../user-profile/views/UserProfileGroupDetailsView';
import { GroupInfoWindowView } from '../layouts/standalone/GroupInfoWindowView';

export const GroupInformationStandaloneView: FC<{}> = props =>
{
    const [ groupInformation, setGroupInformation ] = useState<GroupInformationParser>(null);

    useMessageEvent<GroupInformationEvent>(GroupInformationEvent, event =>
    {
        const parser = event.getParser();

        setGroupInformation(current => ((current && (current.id === parser.id)) || parser.flag) ? parser : current);
    });

    useMessageEvent<HabboGroupDeactivatedMessageEvent>(HabboGroupDeactivatedMessageEvent, event =>
    {
        const groupId = event.getParser().groupId;

        setGroupInformation(current => (current?.id === groupId) ? null : current);
    });

    if(!groupInformation) return null;

    const close = () => setGroupInformation(null);

    return <DraggableWindow uniqueKey="nitro-group-information-standalone" handleSelector=".nitro-group-information-standalone .habbo-layout-frame-drag-region">
        <div className="nitro-group-information-standalone">
            <GroupInfoWindowView
                className="group-information-standalone-layout"
                slots={ {
                    group_cont: <div className="user-profile-xml-controller group-information-standalone-details">
                        <div className="user-profile-group-details">
                            <UserProfileGroupDetailsView groupInformation={ groupInformation } groupEntry={ null } onProfileRefresh={ close } />
                        </div>
                    </div>
                } }
                onClose={ close } />
        </div>
    </DraggableWindow>;
};
