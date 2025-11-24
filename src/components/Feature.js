export default function Feature({ title, description, imagePosition = 'left', children }) {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24 ${imagePosition === 'right' ? 'md:flex-row-reverse' : ''}`}>
            <div className={imagePosition === 'right' ? 'md:order-2' : ''}>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 flex items-center justify-center min-h-[300px]">
                    <div className="text-8xl opacity-30">
                        {children || '📊'}
                    </div>
                </div>
            </div>
            <div className={`p-4 ${imagePosition === 'right' ? 'md:order-1' : ''}`}>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
            </div>
        </div>
    );
}
