import { ChangeUserNameMessageComposer, CheckUserNameMessageComposer, CheckUserNameResultMessageEvent, UserNameChangeMessageEvent } from '@nitrots/nitro-renderer';
import { FC, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { GetSessionDataManager, LocalizeText, SendMessageComposer } from '../../../api';
import { DraggableWindow } from '../../../common';
import { HabboLayoutRuntimeProvider } from '../../../common/habbo';
import { useMessageEvent } from '../../../hooks';
import { NewuserChangeNameView } from '../layouts/NewuserChangeNameView';
import { NewuserNameSuggestionItemView } from '../layouts/NewuserNameSuggestionItemView';

const AVAILABLE = 0;
const TOO_SHORT = 2;
const TOO_LONG = 3;
const NOT_VALID = 4;
const TAKEN_WITH_SUGGESTIONS = 5;
const DISABLED = 6;
const MERGE_HOTEL_DOWN = 7;
const NAME_SUGGESTION_BG_COLOR = 13232628;
const NAME_SUGGESTION_BG_COLOR_OVER = 11129827;

const NameSuggestionItem: FC<{ name: string; onSelect: () => void }> = ({ name, onSelect }) =>
{
    const elementRef = useRef<HTMLDivElement>();
    const [ width, setWidth ] = useState(22);
    const runtimeController = { backgroundColors: { content: NAME_SUGGESTION_BG_COLOR }, hoverColors: { content: NAME_SUGGESTION_BG_COLOR_OVER }};

    useLayoutEffect(() =>
    {
        const element = elementRef.current;
        const content = element?.querySelector<HTMLElement>('[data-habbo-node-name="content"]');

        if(!element || !content) return;

        const update = () => setWidth(Math.max(2, Math.min(120, content.offsetWidth)) + 4);
        const observer = new ResizeObserver(update);

        observer.observe(content);
        update();

        return () => observer.disconnect();
    }, [ name ]);

    return <div ref={ elementRef } className="avatar-editor-name-suggestion" style={ { width } } onClick={ onSelect }>
        <HabboLayoutRuntimeProvider controller={ runtimeController }>
            <NewuserNameSuggestionItemView captions={ { content: name } } />
        </HabboLayoutRuntimeProvider>
    </div>;
};

export const AvatarEditorNameChangeView: FC<{ onClose: () => void }> = ({ onClose }) =>
{
    const [ name, setName ] = useState('');
    const [ checkedName, setCheckedName ] = useState<string>(null);
    const [ pendingName, setPendingName ] = useState<string>(null);
    const [ isChecking, setIsChecking ] = useState(false);
    const [ infoText, setInfoText ] = useState('');
    const [ suggestions, setSuggestions ] = useState<string[]>([]);
    const [ suggestionsVisible, setSuggestionsVisible ] = useState(false);
    const runtimeController = { enabled: {
        input: !isChecking,
        check_name_button: !isChecking,
        select_name_button: !isChecking && name.length > 2
    }};

    const beginCheck = useCallback((value: string, pending = false) =>
    {
        if(!value || value.length < 1 || isChecking) return;

        if(pending) setPendingName(value);
        setIsChecking(true);
        setSuggestionsVisible(false);
        setInfoText(LocalizeText('help.tutorial.name.wait_while_checking'));
        SendMessageComposer(new CheckUserNameMessageComposer(value));
    }, [ isChecking ]);

    const submitCheckedName = useCallback((value: string) =>
    {
        if(!value) return;

        SendMessageComposer(new ChangeUserNameMessageComposer(value));
    }, []);

    useMessageEvent<CheckUserNameResultMessageEvent>(CheckUserNameResultMessageEvent, event =>
    {
        const parser = event.getParser();

        if(!parser) return;

        setIsChecking(false);

        if(parser.resultCode === AVAILABLE)
        {
            setCheckedName(parser.name);
            setName(parser.name);
            setSuggestionsVisible(false);
            setInfoText(LocalizeText('help.tutorial.name.available', [ 'name' ], [ parser.name ]));

            if(pendingName === parser.name)
            {
                setPendingName(null);
                submitCheckedName(parser.name);
            }

            return;
        }

        setCheckedName(null);
        setPendingName(null);
        setSuggestions(parser.nameSuggestions || []);

        switch(parser.resultCode)
        {
            case TOO_SHORT:
                setInfoText(LocalizeText('help.tutorial.name.short'));
                break;
            case TOO_LONG:
                setInfoText(LocalizeText('help.tutorial.name.long'));
                break;
            case NOT_VALID:
                setInfoText(LocalizeText('help.tutorial.name.invalid', [ 'name' ], [ parser.name ]));
                break;
            case TAKEN_WITH_SUGGESTIONS:
                setInfoText(LocalizeText('help.tutorial.name.taken', [ 'name' ], [ parser.name ]));
                break;
            case DISABLED:
                setInfoText(LocalizeText('help.tutorial.name.change_not_allowed'));
                break;
            case MERGE_HOTEL_DOWN:
                setInfoText(LocalizeText('help.tutorial.name.merge_hotel_down'));
                break;
            default:
                setInfoText(LocalizeText('help.tutorial.name.info'));
        }

        setSuggestionsVisible(parser.resultCode !== DISABLED && parser.resultCode !== MERGE_HOTEL_DOWN && !!parser.nameSuggestions?.length);
    });

    useMessageEvent<UserNameChangeMessageEvent>(UserNameChangeMessageEvent, event =>
    {
        const parser = event.getParser();

        if(parser?.webId === GetSessionDataManager().userId) onClose();
    });

    const selectSuggestion = (suggestion: string) =>
    {
        setName(suggestion);
        setCheckedName(null);
        setSuggestionsVisible(false);
        setInfoText(LocalizeText('help.tutorial.name.info'));
    };

    return <DraggableWindow uniqueKey="avatar-editor-name-change" handleSelector=".avatar-editor-name-change .habbo-layout-frame-caption">
        <HabboLayoutRuntimeProvider controller={ runtimeController }>
            <NewuserChangeNameView
                className="avatar-editor-name-change"
                slots={ {
                    input: <input className="avatar-editor-name-input" value={ name } maxLength={ 15 } disabled={ isChecking } onChange={ event =>
                    {
                        setName(event.target.value);
                        setCheckedName(null);
                    } } />,
                    suggestions: suggestionsVisible ? <div className="avatar-editor-name-suggestions">{ suggestions.map(suggestion => <NameSuggestionItem key={ suggestion } name={ suggestion } onSelect={ () => selectSuggestion(suggestion) } />) }</div> : null
                } }
                visibility={ { suggestions: suggestionsVisible } }
                captions={ { info_text: infoText } }
                onClose={ onClose }
                onAction={ action =>
                {
                    if(action === 'check_name_button') beginCheck(name);
                    if(action === 'select_name_button')
                    {
                        if(checkedName === name) submitCheckedName(name);
                        else beginCheck(name, true);
                    }
                    if(action === 'cancel_selection_button') onClose();
                } } />
        </HabboLayoutRuntimeProvider>
    </DraggableWindow>;
};
