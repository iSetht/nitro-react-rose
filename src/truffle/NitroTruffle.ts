import { FlashFont } from 'truffle-text';
import { preloadTruffle } from 'truffle-text/react';
import type { PackedTruffleText } from 'truffle-text/packed';

let preloadPromise: ReturnType<typeof preloadTruffle>;
let cloveWarmupPromise: Promise<void>;
export const TRUFFLE_UNICODE_FALLBACKS = [ 'Noto Sans Arabic', 'Zen Kaku Gothic New' ];
const TRUFFLE_UNICODE_FONTS = [
    {
        family: TRUFFLE_UNICODE_FALLBACKS[0],
        regularFile: 'NotoSansArabic-Regular.ttf',
        boldFile: 'NotoSansArabic-Bold.ttf'
    },
    {
        family: TRUFFLE_UNICODE_FALLBACKS[1],
        regularFile: 'ZenKakuGothicNew-Regular.ttf',
        boldFile: 'ZenKakuGothicNew-Bold.ttf'
    }
];
const CLOVE_STARTUP_STYLES: Array<string | Record<string, unknown>> = [
    'u_regular',
    'u_bold',
    'u_small',
    'u_frame_title',
    {
        fontFamily: 'Volter',
        size: 9,
        bold: false,
        italic: false,
        color: 0x000000,
        antiAliasType: 'normal',
        gridFitType: 'none',
        sharpness: 0,
        thickness: 0,
        kerning: false
    }
];

const registerUnicodeFonts = async (truffle: PackedTruffleText) =>
{
    const fonts = await Promise.all(TRUFFLE_UNICODE_FONTS.flatMap(font => [
        { family: font.family, file: font.regularFile, bold: false },
        { family: font.family, file: font.boldFile, bold: true }
    ]).map(async font =>
    {
        const response = await fetch(`./assets/truffle-fallbacks/${ font.file }`);

        if(!response.ok) throw new Error(`Unable to load Truffle fallback font ${ font.file }: HTTP ${ response.status }`);

        return { ...font, data: await response.arrayBuffer() };
    }));

    fonts.forEach(font =>
    {
        const faceName = `${ font.family } ${ font.bold ? 'Bold' : 'Regular' }`;
        const face = new FlashFont(new Uint8Array(font.data), faceName);

        for(const italic of [ false, true ])
        {
            truffle.registerFont(font.family, face, {
                bold: font.bold,
                italic,
                name: faceName
            });
        }
    });

    return truffle;
};

export const preloadNitroTruffle = () =>
{
    if(!preloadPromise)
    {
        preloadPromise = preloadTruffle({
            base: './assets/truffle',
            styles: null
        }).then(registerUnicodeFonts);
    }

    return preloadPromise;
};

export const preloadCloveTruffle = () =>
{
    if(!preloadPromise)
    {
        preloadPromise = preloadTruffle({
            base: './assets/truffle',
            styles: CLOVE_STARTUP_STYLES
        }).then(registerUnicodeFonts);
    }

    return preloadPromise;
};

export const warmCloveTruffle = () =>
{
    if(!cloveWarmupPromise)
    {
        cloveWarmupPromise = preloadCloveTruffle().then(truffle => new Promise<void>((resolve, reject) =>
        {
            const warmRemainingStyles = () => truffle.ensureAllStyles().then(resolve, reject);

            if(typeof window === 'undefined')
            {
                warmRemainingStyles();
                return;
            }

            window.requestAnimationFrame(() =>
            {
                const requestIdle = (window as Window & {
                    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
                }).requestIdleCallback;

                if(requestIdle) requestIdle(warmRemainingStyles, { timeout: 3000 });
                else window.setTimeout(warmRemainingStyles, 500);
            });
        }));
    }

    return cloveWarmupPromise;
};
