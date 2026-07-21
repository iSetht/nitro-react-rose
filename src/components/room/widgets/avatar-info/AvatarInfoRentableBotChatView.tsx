import { BotSkillSaveComposer, RoomObjectType } from '@nitrots/nitro-renderer';
import { FC, useState } from 'react';
import { BotSkillsEnum, GetConfiguration, LocalizeText, RoomWidgetUpdateRentableBotChatEvent, SendMessageComposer } from '../../../../api';
import { HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { ContextMenuView } from '../context-menu/ContextMenuView';
import { ChatterConfigurationView } from './layouts/ChatterConfigurationView';

interface AvatarInfoRentableBotChatViewProps
{
    chatEvent: RoomWidgetUpdateRentableBotChatEvent;
    onClose(): void;
}

export const AvatarInfoRentableBotChatView: FC<AvatarInfoRentableBotChatViewProps> = props =>
{
    const { chatEvent = null, onClose = null } = props;
    // eslint-disable-next-line no-template-curly-in-string
    const [ newText, setNewText ] = useState(chatEvent.chat === '${bot.skill.chatter.configuration.text.placeholder}' ? '' : chatEvent.chat);
    const [ automaticChat, setAutomaticChat ] = useState(chatEvent.automaticChat);
    const [ mixSentences, setMixSentences ] = useState(chatEvent.mixSentences);
    const [ chatDelay, setChatDelay ] = useState(chatEvent.chatDelay);
    const save = () =>
    {
        const text = newText.replace(/;#;/g, ' ');

        SendMessageComposer(new BotSkillSaveComposer(chatEvent.botId, BotSkillsEnum.SETUP_CHAT, `${ text };#;${ automaticChat };#;${ chatDelay };#;${ mixSentences }`));
        onClose();
    };
    const processAction = (name: string) =>
    {
        switch(name)
        {
            case 'save_button': save(); break;
            case 'cancel_button': onClose(); break;
            case 'auto_chat_checkbox': setAutomaticChat(value => !value); break;
            case 'markov_checkbox': setMixSentences(value => !value); break;
            case 'help_link': window.open(GetConfiguration('link.format.bots.help')); break;
        }
    };

    return <ContextMenuView objectId={ chatEvent.objectId } category={ chatEvent.category } userType={ RoomObjectType.RENTABLE_BOT } classNames={ [ 'xml-context-menu' ] } onClose={ onClose }>
        <HabboLayoutRuntimeProvider controller={ {
            rootSize: { width: 278, height: 369 },
            geometryOverrides: { '0': { x: 0, y: 0 }},
            textColors: { cancel_button: 0x000000, save_button: 0xFFFFFF },
            selected: { auto_chat_checkbox: automaticChat, markov_checkbox: mixSentences },
            appendedSlots: {
                chat_text: <textarea autoFocus className="habbo-layout-input-overlay" value={ newText } aria-label={ LocalizeText('bot.skill.chatter.configuration.chat.text') } onChange={ event => setNewText(event.target.value) } />,
                chat_delay_text: <input className="habbo-layout-input-overlay" type="number" value={ chatDelay } aria-label={ LocalizeText('bot.skill.chatter.configuration.chat.delay') } onChange={ event => setChatDelay(event.target.valueAsNumber || 0) } />
            },
            resizable: false
        } }>
            <ChatterConfigurationView
                className="avatar-menu-xml-layout"
                captions={ {
                    chat_text: newText || LocalizeText('bot.skill.chatter.configuration.text.placeholder'),
                    chat_delay_text: chatDelay.toString()
                } }
                onAction={ processAction }
                onClose={ onClose } />
        </HabboLayoutRuntimeProvider>
    </ContextMenuView>;
};
