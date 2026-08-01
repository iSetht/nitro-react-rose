import { HabboClubLevelEnum, RoomControllerLevel } from '@nitrots/nitro-renderer';
import { FC, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createTruffleEditable, TruffleEditable } from 'truffle-text/editable';
import { getTruffle } from 'truffle-text/react';
import { ChatMessageTypeEnum, CreateLinkEvent, GetClubMemberLevel, GetConfiguration, GetSessionDataManager, LocalizeText, RoomWidgetUpdateChatInputContentEvent } from '../../../../api';
import { HabboBitmapView, HabboLayoutRuntimeProvider } from '../../../../common/habbo';
import { useChatInputWidget, useRoom, useSessionInfo, useUiEvent } from '../../../../hooks';
import { TRUFFLE_UNICODE_FALLBACKS } from '../../../../truffle';
import { ChatInputStyleSelectorView } from './ChatInputStyleSelectorView';
import { ChatinputWindowNewView } from './layouts/ChatinputWindowNewView';

const CHAT_INPUT_TEXT_FORMAT = {
    styleName: 'u_regular',
    size: 17,
    bold: false,
    italic: false,
    antiAliasType: 'advanced',
    gridFitType: 'pixel',
    sharpness: 0,
    thickness: 0,
    kerning: false,
    letterSpacing: 0,
    leading: 0,
    color: 0x000000,
    fontFallbacks: [ ...TRUFFLE_UNICODE_FALLBACKS ],
    fidelity: 'auto' as const
};

export const ChatInputView: FC<{}> = props =>
{
    const [ chatValue, setChatValue ] = useState<string>('');
    const [ styleSelectorVisible, setStyleSelectorVisible ] = useState(false);
    const [ helpButtonVisible, setHelpButtonVisible ] = useState(false);
    const helpHideTimerRef = useRef<number>();
    const editorHostRef = useRef<HTMLDivElement>();
    const editorRef = useRef<TruffleEditable>();
    const { chatStyleId = 0, chatFontSizeMode = 0, updateChatStyleId = null, updateChatFontSizeMode = null } = useSessionInfo();
    const { selectedUsername = '', floodBlocked = false, floodBlockedSeconds = 0, setIsTyping = null, setIsIdle = null, sendChat = null } = useChatInputWidget();
    const { roomSession = null } = useRoom();
    const inputRef = useRef<HTMLTextAreaElement>();

    const chatModeIdWhisper = useMemo(() => LocalizeText('widgets.chatinput.mode.whisper'), []);
    const chatModeIdShout = useMemo(() => LocalizeText('widgets.chatinput.mode.shout'), []);
    const chatModeIdSpeak = useMemo(() => LocalizeText('widgets.chatinput.mode.speak'), []);
    const maxChatLength = useMemo(() => GetConfiguration<number>('chat.input.maxlength', 100), []);

    const anotherInputHasFocus = useCallback(() =>
    {
        const activeElement = document.activeElement;

        if(!activeElement) return false;

        if(inputRef && (inputRef.current === activeElement)) return false;

        if(!(activeElement instanceof HTMLInputElement) && !(activeElement instanceof HTMLTextAreaElement)) return false;

        return true;
    }, [ inputRef ]);

    const setInputFocus = useCallback(() =>
    {
        const input = inputRef.current;

        if(!input) return;

        input.focus();
        input.setSelectionRange((input.value.length * 2), (input.value.length * 2));
    }, [ inputRef ]);

    const checkSpecialKeywordForInput = useCallback(() =>
    {
        setChatValue(prevValue =>
        {
            if((prevValue !== chatModeIdWhisper) || !selectedUsername.length) return prevValue;

            return (`${ prevValue } ${ selectedUsername }`);
        });
    }, [ selectedUsername, chatModeIdWhisper ]);

    const sendChatValue = useCallback((value: string, shiftKey: boolean = false) =>
    {
        if(!value || (value === '')) return;

        let chatType = (shiftKey ? ChatMessageTypeEnum.CHAT_SHOUT : ChatMessageTypeEnum.CHAT_DEFAULT);
        let text = value;

        const parts = text.split(' ');

        let recipientName = '';
        let append = '';

        switch(parts[0])
        {
            case chatModeIdWhisper:
                chatType = ChatMessageTypeEnum.CHAT_WHISPER;
                recipientName = parts[1];
                append = (chatModeIdWhisper + ' ' + recipientName + ' ');

                parts.shift();
                parts.shift();
                break;
            case chatModeIdShout:
                chatType = ChatMessageTypeEnum.CHAT_SHOUT;

                parts.shift();
                break;
            case chatModeIdSpeak:
                chatType = ChatMessageTypeEnum.CHAT_DEFAULT;

                parts.shift();
                break;
        }

        text = parts.join(' ');

        setIsTyping(false);
        setIsIdle(false);

        if(text.length <= maxChatLength)
        {
            if(/%CC%/g.test(encodeURIComponent(text)))
            {
                setChatValue('');
            }
            else
            {
                setChatValue('');
                sendChat(text, chatType, recipientName, chatStyleId);
            }
        }

        setChatValue(append);
    }, [ chatModeIdWhisper, chatModeIdShout, chatModeIdSpeak, maxChatLength, chatStyleId, setIsTyping, setIsIdle, sendChat ]);

    const updateChatInput = useCallback((value: string) =>
    {
        if(!value || !value.length)
        {
            setIsTyping(false);
        }
        else
        {
            setIsTyping(true);
            setIsIdle(true);
        }

        setChatValue(value);
    }, [ setIsTyping, setIsIdle ]);

    useLayoutEffect(() =>
    {
        const host = editorHostRef.current;
        const truffle = getTruffle();

        if(!host || !truffle) return;

        const editor = createTruffleEditable(host, truffle, {
            style: CHAT_INPUT_TEXT_FORMAT,
            value: '',
            placeholder: LocalizeText('widgets.chatinput.default'),
            width: 326,
            height: 24,
            background: 'transparent',
            caretColor: '#000000',
            ariaLabel: LocalizeText('widgets.chatinput.default'),
            onInput: value => updateChatInput(value)
        });

        editor.input.maxLength = maxChatLength;
        editorRef.current = editor;
        inputRef.current = editor.input;

        return () =>
        {
            if(editorRef.current === editor) editorRef.current = null;
            if(inputRef.current === editor.input) inputRef.current = null;
            editor.destroy();
        };
    }, [ maxChatLength, updateChatInput ]);

    useEffect(() =>
    {
        const editor = editorRef.current;

        if(editor && editor.value !== chatValue) editor.value = chatValue;
    }, [ chatValue ]);

    const onKeyDownEvent = useCallback((event: KeyboardEvent) =>
    {
        if(floodBlocked || !inputRef.current || anotherInputHasFocus()) return;

        if(document.activeElement !== inputRef.current) setInputFocus();

        const value = inputRef.current.value;

        switch(event.key)
        {
            case ' ':
            case 'Space':
                checkSpecialKeywordForInput();
                return;
            case 'NumpadEnter':
            case 'Enter':
                event.preventDefault();
                sendChatValue(value, event.shiftKey);
                return;
            case 'Backspace':
                if(value)
                {
                    const parts = value.split(' ');

                    if((parts[0] === chatModeIdWhisper) && (parts.length === 3) && (parts[2] === ''))
                    {
                        setChatValue('');
                    }
                }
                return;
        }

    }, [ floodBlocked, inputRef, chatModeIdWhisper, anotherInputHasFocus, setInputFocus, checkSpecialKeywordForInput, sendChatValue ]);

    useUiEvent<RoomWidgetUpdateChatInputContentEvent>(RoomWidgetUpdateChatInputContentEvent.CHAT_INPUT_CONTENT, event =>
    {
        switch(event.chatMode)
        {
            case RoomWidgetUpdateChatInputContentEvent.WHISPER: {
                setChatValue(`${ chatModeIdWhisper } ${ event.userName } `);
                return;
            }
            case RoomWidgetUpdateChatInputContentEvent.SHOUT:
                return;
        }
    });

    const chatStyleIds = useMemo(() =>
    {
        let styleIds: number[] = [];

        const styles = GetConfiguration<{ styleId: number, minRank: number, isSystemStyle: boolean, isHcOnly: boolean, isAmbassadorOnly: boolean }[]>('chat.styles');

        for(const style of styles)
        {
            if(!style) continue;

            if(style.minRank > 0)
            {
                if(GetSessionDataManager().hasSecurity(style.minRank)) styleIds.push(style.styleId);

                continue;
            }

            if(style.isSystemStyle)
            {
                if(GetSessionDataManager().hasSecurity(RoomControllerLevel.MODERATOR))
                {
                    styleIds.push(style.styleId);
                }

                continue;
            }

            if(GetConfiguration<number[]>('chat.styles.disabled').indexOf(style.styleId) >= 0) continue;

            if(style.isHcOnly && (GetClubMemberLevel() >= HabboClubLevelEnum.CLUB))
            {
                styleIds.push(style.styleId);

                continue;
            }

            if(style.isAmbassadorOnly && GetSessionDataManager().isAmbassador)
            {
                styleIds.push(style.styleId);

                continue;
            }

            if(!style.isHcOnly && !style.isAmbassadorOnly) styleIds.push(style.styleId);
        }

        return styleIds;
    }, []);

    useEffect(() =>
    {
        document.body.addEventListener('keydown', onKeyDownEvent);

        return () =>
        {
            document.body.removeEventListener('keydown', onKeyDownEvent);
        }
    }, [ onKeyDownEvent ]);

    useEffect(() => () =>
    {
        if(helpHideTimerRef.current !== undefined) window.clearTimeout(helpHideTimerRef.current);
    }, []);

    const showHelpButton = () =>
    {
        if(helpHideTimerRef.current !== undefined) window.clearTimeout(helpHideTimerRef.current);

        setHelpButtonVisible(true);
    };

    const hideHelpButton = () =>
    {
        if(helpHideTimerRef.current !== undefined) window.clearTimeout(helpHideTimerRef.current);

        helpHideTimerRef.current = window.setTimeout(() => setHelpButtonVisible(false), 400);
    };

    if(!roomSession || roomSession.isSpectator) return null;

    const controller = {
        textColors: { chat_input: 0x000000 },
        rootSize: { width: 475, height: 100 },
        geometryOverrides: { bubblecont: { width: 475 }}
    };

    return createPortal(
        <div className="xml-chat-input-window" onMouseEnter={ showHelpButton } onMouseLeave={ hideHelpButton }>
            <HabboLayoutRuntimeProvider controller={ controller }>
                <ChatinputWindowNewView
                    slots={ {
                        chat_input: !floodBlocked ? <div ref={ editorHostRef } className="xml-chat-input-editor" /> : null,
                        style_bg: <HabboBitmapView assetName="common_chat_style_block" stretchedX={ false } stretchedY={ false } />,
                        style_icon: <HabboBitmapView assetName="common_chat_styles" stretchedX={ false } stretchedY={ false } pivotPoint="center" />
                    } }
                    visibility={ {
                        chat_input: !floodBlocked,
                        block_text: floodBlocked,
                        helpbutton: helpButtonVisible,
                        chatstyles_menu: false
                    } }
                    captions={ { block_text: LocalizeText('chat.input.alert.flood', [ 'time' ], [ floodBlockedSeconds.toString() ]) } }
                    onAction={ name =>
                    {
                        if(name === 'styles') setStyleSelectorVisible(current => !current);
                        if(name === 'helpbutton') CreateLinkEvent('habbopages/chat/commands');
                    } } />
            </HabboLayoutRuntimeProvider>
            <ChatInputStyleSelectorView
                visible={ styleSelectorVisible }
                chatStyleId={ chatStyleId }
                chatStyleIds={ chatStyleIds }
                chatFontSizeMode={ chatFontSizeMode }
                selectChatStyleId={ updateChatStyleId }
                selectChatFontSizeMode={ updateChatFontSizeMode } />
        </div>, document.getElementById('toolbar-chat-input-container'));
}
