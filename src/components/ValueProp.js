export default function ValueProp({ icon, title, description }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-blue-600">
            <div className="text-5xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
            <p className="text-base text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
}
