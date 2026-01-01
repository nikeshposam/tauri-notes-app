type CardDescriptionProps = React.PropsWithChildren<{
    className?: any
}>

export const CardDescription = ({ children, ...props }: CardDescriptionProps) => {
    return (
        <div className={`text-sm ${props.className}`}>
            {children}
        </div>
    )
}
