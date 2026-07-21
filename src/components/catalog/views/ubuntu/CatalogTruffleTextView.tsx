import { FC } from 'react';
import { TruffleTextView } from '../../../../truffle';

interface CatalogTruffleTextViewProps
{
    text: string | number;
    bold?: boolean;
}

export const CatalogTruffleTextView: FC<CatalogTruffleTextViewProps> = ({ text, bold = false }) =>
    <TruffleTextView text={ text } format={ bold ? 'u_bold' : 'u_regular' } />;
