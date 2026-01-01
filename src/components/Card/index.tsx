import React from 'react'
import { CardTitle } from './title';
import { CardDescription } from './description';

type CardProps = React.PropsWithChildren<{
    className?: string
}>;

const Card = (props: CardProps) => {
    return (
        <div className={`shadow-lg inset-shadow-sm rounded-xl py-3 px-4 ${props.className}`}>{props.children}</div>
    )
}

Card.CardTitle = CardTitle;
Card.CardDescription = CardDescription;

export default Card