type CardTitleProps = React.PropsWithChildren<{
    className?: any
}>

export const CardTitle = ({ children, ...props }: CardTitleProps) => {
    return (
        <div className={`text-lg font-bold ${props.className}`}>
            {children}
        </div>
    )
}
