export default function Container({ children, className = '', variant = 'narrow' }) {
    const maxWidth = variant === 'wide' ? 'max-w-4xl' : 'max-w-xl';

    return (
        <div className={`mx-auto px-6 ${maxWidth} ${className}`}>
            {children}
        </div>
    );
}
